import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, ProgressBarAndroid } from 'react-native';
import tw from 'twrnc';

const Quiz = () => {
  const questions = [
    {
      question: 'Why is saving money important?',
      options: [
        { option: 'For emergencies', isCorrect: true },
        { option: 'To buy luxury items', isCorrect: false },
        { option: 'To avoid paying taxes', isCorrect: false },
      ],
    },
    {
      question: 'What is the safest way to invest?',
      options: [
        { option: 'Gambling', isCorrect: false },
        { option: 'Stock market', isCorrect: false },
        { option: 'Government bonds', isCorrect: true },
      ],
    },
    {
      question: 'What is a budget?',
      options: [
        { option: 'A plan to track income and expenses', isCorrect: true },
        { option: 'A list of debts', isCorrect: false },
        { option: 'A monthly bill', isCorrect: false },
      ],
    },
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(10); // Timer for each question (10 seconds)
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    if (timeLeft > 0 && !showFeedback) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showFeedback) {
      handleOptionPress(false); // Auto mark incorrect if time runs out
    }
  }, [timeLeft, showFeedback]);

  const handleOptionPress = (isCorrect) => {
    setSelectedAnswer(isCorrect);
    setShowFeedback(true);

    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      setShowFeedback(false);
      setSelectedAnswer(null);
      setTimeLeft(10); // Reset the timer for the next question

      if (currentQuestionIndex + 1 < questions.length) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setIsQuizComplete(true);
      }
    }, 2000); // Show feedback for 2 seconds before moving on
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsQuizComplete(false);
    setTimeLeft(10);
  };

  return (
    <View style={tw`flex-1 justify-center items-center bg-gray-100`}>
      {isQuizComplete ? (
        <View style={tw`items-center`}>
          <Text style={tw`text-3xl font-bold mb-4`}>
            Quiz Completed! 🎉
          </Text>
          <Text style={tw`text-2xl font-semibold mb-6`}>Your Score: {score}/{questions.length}</Text>
          <TouchableOpacity
            style={tw`bg-purple-700 rounded-full py-3 px-6 shadow-md`}
            onPress={restartQuiz}
          >
            <Text style={tw`text-white text-lg font-semibold`}>Restart Quiz</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={tw`w-full p-4`}>
          <Text style={tw`text-xl font-bold mb-6 text-center`}>
            Question {currentQuestionIndex + 1} of {questions.length}
          </Text>

          <Text style={tw`text-lg mb-6 text-center`}>{questions[currentQuestionIndex].question}</Text>

          {/* Timer Progress Bar */}
          <ProgressBarAndroid
            styleAttr="Horizontal"
            indeterminate={false}
            progress={timeLeft / 10}
            color={timeLeft <= 3 ? 'red' : 'blue'}
            style={tw`mb-4 w-full`}
          />

          <FlatList
            data={questions[currentQuestionIndex].options}
            keyExtractor={(item) => item.option}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  tw`rounded-full py-3 px-6 shadow-md my-2`,
                  selectedAnswer !== null && item.isCorrect ? tw`bg-green-500` : tw`bg-blue-500`,
                  selectedAnswer !== null && !item.isCorrect && selectedAnswer === false ? tw`bg-red-500` : tw`bg-blue-500`,
                ]}
                onPress={() => handleOptionPress(item.isCorrect)}
                disabled={showFeedback} // Disable buttons when showing feedback
              >
                <Text style={tw`text-white text-lg text-center`}>
                  {item.option}
                </Text>
              </TouchableOpacity>
            )}
          />

          {/* Feedback message */}
          {showFeedback && (
            <Text style={tw`text-xl font-bold mt-4 text-center`}>
              {selectedAnswer ? 'Correct! 🎉' : 'Wrong! ❌'}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

export default Quiz;
