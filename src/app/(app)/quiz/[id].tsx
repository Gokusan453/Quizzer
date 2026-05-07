import { getQuestionsByQuiz } from "@core/modules/questions/api.questions";
import { getQuizById } from "@core/modules/quizzes/api.quizzes";
import { hasPlayedQuiz, saveResult, updateUserPoints } from "@core/modules/results/api.results";
import ThemedText from "@design/Typography/ThemedText";
import DefaultView from "@design/View/DefaultView";
import { Ionicons } from "@expo/vector-icons";
import useAuth from "@functional/auth/useAuth";
import { useHaptics } from "@functional/settings/useHaptics";
import { useSoundEffects } from "@functional/settings/useSoundEffects";
import { quizStyles } from "@style/quiz.styling";
import { Colors, Spacing } from "@style/theme";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Keyboard, TextInput, TouchableOpacity, View } from "react-native";

const QuizScreen = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const { playSuccess, playError } = useSoundEffects();
    const haptics = useHaptics();

    const [questionIndex, setQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [inputAnswer, setInputAnswer] = useState("");
    const [showFeedback, setShowFeedback] = useState(false);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [finished, setFinished] = useState(false);
    const [resultSaved, setResultSaved] = useState(false);
    const [alreadyPlayed, setAlreadyPlayed] = useState<{ played: boolean; score?: number } | null>(null);
    const [checkingPlayed, setCheckingPlayed] = useState(true);

    const { data: quiz } = useQuery({
        queryKey: ["quiz", id],
        queryFn: () => getQuizById(id!),
        enabled: !!id,
    });

    const { data: questions, isLoading } = useQuery({
        queryKey: ["questions", id],
        queryFn: () => getQuestionsByQuiz(id!),
        enabled: !!id,
    });

    useEffect(() => {
        const checkPlayed = async () => {
            if (!id || !user?.id) {
                setCheckingPlayed(false);
                return;
            }
            try {
                const result = await hasPlayedQuiz(id, user.id);
                setAlreadyPlayed(result);
            } catch (error) {
            } finally {
                setCheckingPlayed(false);
            }
        };
        checkPlayed();
    }, [id, user?.id]);

    const currentQuestion = questions?.[questionIndex];
    const totalQuestions = questions?.length || 0;
    const isCorrect = selectedAnswer === currentQuestion?.correct_answer;

    useEffect(() => {
        if (!currentQuestion || showFeedback || finished) return;

        setTimeLeft(currentQuestion.timer);

        const interval = setInterval(() => {
            setTimeLeft((t) => {
                if (t <= 1) {
                    setShowFeedback(true);
                    return 0;
                }
                return t - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [questionIndex, showFeedback, finished]);

    useEffect(() => {
        if (finished && !resultSaved && user && id) {
            const saveQuizResult = async () => {
                try {
                    await saveResult(id, user.id, score);
                    await updateUserPoints(user.id, score);
                    setResultSaved(true);
                    queryClient.invalidateQueries({ queryKey: ["userResults"] });
                    queryClient.invalidateQueries({ queryKey: ["progress"] });
                    queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
                } catch (error) {
                }
            };
            saveQuizResult();
        }
    }, [finished, resultSaved, user, id, score, queryClient]);

    const selectAnswer = (answer: string) => {
        if (showFeedback) return;
        setSelectedAnswer(answer);
        setShowFeedback(true);

        if (answer === currentQuestion?.correct_answer) {
            const bonus = Math.round((timeLeft / currentQuestion.timer) * currentQuestion.points);
            setScore((p) => p + currentQuestion.points + bonus);
            playSuccess();
            haptics.success();
        } else {
            playError();
            haptics.error();
        }
    };

    const submitInputAnswer = () => {
        if (showFeedback || !inputAnswer.trim()) return;
        Keyboard.dismiss();

        const userAnswer = inputAnswer.trim().toLowerCase();
        const correctAnswer = currentQuestion?.correct_answer?.toLowerCase() || "";
        const isAnswerCorrect = userAnswer === correctAnswer;

        setSelectedAnswer(inputAnswer);
        setShowFeedback(true);

        if (isAnswerCorrect) {
            const bonus = Math.round((timeLeft / (currentQuestion?.timer || 30)) * (currentQuestion?.points || 10));
            setScore((p) => p + (currentQuestion?.points || 10) + bonus);
            playSuccess();
            haptics.success();
        } else {
            playError();
            haptics.error();
        }
    };

    const nextQuestion = () => {
        if (questionIndex < totalQuestions - 1) {
            setQuestionIndex((i) => i + 1);
            setSelectedAnswer(null);
            setInputAnswer("");
            setShowFeedback(false);
        } else {
            setFinished(true);
        }
    };

    if (!id || isLoading || checkingPlayed) {
        return (
            <DefaultView>
                <ThemedText>Loading...</ThemedText>
            </DefaultView>
        );
    }

    if (alreadyPlayed?.played) {
        return (
            <>
                <Stack.Screen options={{ title: quiz?.title || "Quiz" }} />
                <DefaultView>
                    <View style={quizStyles.resultsContainer}>
                        <Ionicons name="checkmark-circle" size={64} color={Colors.success[500]} />
                        <ThemedText style={quizStyles.resultsTitle}>Quiz voltooid</ThemedText>
                        <ThemedText style={quizStyles.resultsScore}>
                            Je score: {alreadyPlayed.score} punten
                        </ThemedText>
                        <TouchableOpacity style={quizStyles.finishButton} onPress={() => router.back()}>
                            <ThemedText style={quizStyles.finishButtonText}>Terug</ThemedText>
                        </TouchableOpacity>
                    </View>
                </DefaultView>
            </>
        );
    }

    if (!questions || questions.length === 0) {
        return (
            <DefaultView>
                <ThemedText>No questions found.</ThemedText>
            </DefaultView>
        );
    }

    if (finished) {
        return (
            <>
                <Stack.Screen options={{ title: "Result" }} />
                <DefaultView>
                    <View style={quizStyles.resultsContainer}>
                        <Ionicons name="trophy" size={64} color={Colors.warning["500"]} />
                        <ThemedText style={quizStyles.resultsTitle}>Finished!</ThemedText>
                        <ThemedText style={quizStyles.resultsScore}>{score} points</ThemedText>
                        <TouchableOpacity style={quizStyles.finishButton} onPress={() => router.back()}>
                            <ThemedText style={quizStyles.finishButtonText}>Back</ThemedText>
                        </TouchableOpacity>
                    </View>
                </DefaultView>
            </>
        );
    }

    const timerProgress = currentQuestion ? timeLeft / currentQuestion.timer : 1;
    const timerColor = timerProgress > 0.5 ? Colors.success[500] : timerProgress > 0.25 ? Colors.warning[500] : Colors.error[500];

    return (
        <>
            <Stack.Screen options={{ title: quiz?.title || "Quiz" }} />
            <DefaultView>
                <ThemedText style={quizStyles.progressText}>
                    Question {questionIndex + 1}/{totalQuestions} • {score} points
                </ThemedText>

                <View style={{ 
                    height: 8, 
                    backgroundColor: Colors.gray[200], 
                    borderRadius: 4, 
                    marginBottom: Spacing.md,
                    overflow: "hidden"
                }}>
                    <View style={{ 
                        height: "100%", 
                        width: `${timerProgress * 100}%`, 
                        backgroundColor: timerColor,
                        borderRadius: 4,
                    }} />
                </View>

                <View style={quizStyles.questionCard}>
                    <ThemedText style={quizStyles.questionText}>{currentQuestion?.question_text}</ThemedText>
                </View>

                <View style={quizStyles.optionsContainer}>
                    {currentQuestion?.question_type === "text_input" ? (
                        <View>
                            <TextInput
                                style={{
                                    backgroundColor: Colors.white,
                                    borderRadius: 12,
                                    padding: Spacing.md,
                                    fontSize: 16,
                                    borderWidth: 2,
                                    borderColor: showFeedback
                                        ? (inputAnswer.trim().toLowerCase() === currentQuestion.correct_answer.toLowerCase()
                                            ? Colors.success[500]
                                            : Colors.error[500])
                                        : Colors.gray[300],
                                    marginBottom: Spacing.md,
                                }}
                                value={inputAnswer}
                                onChangeText={setInputAnswer}
                                placeholder="Typ je antwoord..."
                                placeholderTextColor={Colors.gray[400]}
                                editable={!showFeedback}
                                autoCapitalize="none"
                                autoCorrect={false}
                            />
                            {!showFeedback && (
                                <TouchableOpacity
                                    style={quizStyles.nextButton}
                                    onPress={submitInputAnswer}
                                    disabled={!inputAnswer.trim()}
                                >
                                    <ThemedText style={quizStyles.nextButtonText}>Bevestig</ThemedText>
                                </TouchableOpacity>
                            )}
                        </View>
                    ) : (
                        currentQuestion?.options?.map((option, i) => {
                            let style = quizStyles.optionButton;
                            if (showFeedback && option === currentQuestion.correct_answer) {
                                style = { ...style, ...quizStyles.optionButtonCorrect };
                            } else if (showFeedback && option === selectedAnswer) {
                                style = { ...style, ...quizStyles.optionButtonWrong };
                            }
                            return (
                                <TouchableOpacity key={i} style={style} onPress={() => selectAnswer(option)} disabled={showFeedback}>
                                    <ThemedText style={quizStyles.optionText}>{option}</ThemedText>
                                </TouchableOpacity>
                            );
                        })
                    )}
                </View>

                {showFeedback && (
                    <>
                        <ThemedText style={{ textAlign: "center", marginTop: 16, fontSize: 16 }}>
                            {isCorrect ? "Juist!" : `Fout! Antwoord: ${currentQuestion?.correct_answer}`}
                        </ThemedText>
                        <TouchableOpacity style={quizStyles.nextButton} onPress={nextQuestion}>
                            <ThemedText style={quizStyles.nextButtonText}>
                                {questionIndex < totalQuestions - 1 ? "Next" : "Result"}
                            </ThemedText>
                        </TouchableOpacity>
                    </>
                )}
            </DefaultView>
        </>
    );
};

export default QuizScreen;
