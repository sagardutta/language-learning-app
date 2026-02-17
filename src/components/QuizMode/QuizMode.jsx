import React, { useState, useEffect } from 'react';
import { usePictureAudioPairs } from '../../hooks/usePictureAudioPairs';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import Button from '../Shared/Button';
import ErrorMessage from '../Shared/ErrorMessage';
import './QuizMode.css';

/**
 * Quiz mode component for children
 * Plays audio and asks kids to pick the correct image
 */
const QuizMode = () => {
  const { pairs } = usePictureAudioPairs();
  const { play, stop } = useAudioPlayer();

  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [options, setOptions] = useState([]);
  const [score, setScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  /**
   * Generate a random quiz question
   */
  const generateQuestion = () => {
    if (pairs.length < 2) {
      return null;
    }

    // Pick a random correct answer
    const correctAnswer = pairs[Math.floor(Math.random() * pairs.length)];

    // Get wrong answers (3 random different options)
    const wrongAnswers = pairs
      .filter(pair => pair.id !== correctAnswer.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    // Combine and shuffle all options
    const allOptions = [correctAnswer, ...wrongAnswers]
      .sort(() => Math.random() - 0.5);

    return {
      correct: correctAnswer,
      options: allOptions,
    };
  };

  /**
   * Start the quiz
   */
  const startQuiz = () => {
    setQuizStarted(true);
    setScore(0);
    setQuestionsAnswered(0);
    setShowResults(false);
    loadNextQuestion();
  };

  /**
   * Load next question
   */
  const loadNextQuestion = () => {
    const question = generateQuestion();
    if (question) {
      console.log('=== Quiz Question ===');
      console.log('Correct Answer:', question.correct.name);
      console.log('Correct Answer ID:', question.correct.id);
      console.log('All Options:', question.options.map(opt => opt.name));
      console.log('==================');

      setCurrentQuestion(question);
      setOptions(question.options);
      setFeedback(null);
      setIsAnswered(false);
    }
  };

  /**
   * Play the question audio
   */
  const playQuestionAudio = () => {
    if (currentQuestion?.correct?.audioUrl) {
      play(currentQuestion.correct.audioUrl);
    }
  };

  /**
   * Handle answer selection
   */
  const handleAnswer = (selectedPair) => {
    if (isAnswered) return;

    setIsAnswered(true);
    const isCorrect = selectedPair.id === currentQuestion.correct.id;

    if (isCorrect) {
      setScore(score + 1);
      setFeedback({ type: 'correct', message: `Correct! That's ${currentQuestion.correct.name}!` });
    } else {
      setFeedback({
        type: 'wrong',
        message: `Oops! That was ${selectedPair.name}. The correct answer is ${currentQuestion.correct.name}.`
      });
    }

    setQuestionsAnswered(questionsAnswered + 1);

    // Move to next question or show results
    setTimeout(() => {
      if (questionsAnswered + 1 >= pairs.length || questionsAnswered + 1 >= 10) {
        setShowResults(true);
      } else {
        loadNextQuestion();
      }
    }, 2500);
  };

  /**
   * Restart quiz
   */
  const restartQuiz = () => {
    startQuiz();
  };

  // Check if enough pairs exist for quiz
  if (pairs.length < 2) {
    return (
      <div className="quiz-mode">
        <div className="quiz-empty">
          <h2>Quiz Mode</h2>
          <p className="quiz-empty-message">
            You need at least 2 picture-audio pairs to start the quiz.
            <br />
            Please add more items in Parent Mode first!
          </p>
        </div>
      </div>
    );
  }

  // Show start screen
  if (!quizStarted) {
    return (
      <div className="quiz-mode">
        <div className="quiz-start">
          <h1 className="quiz-title">Quiz Time!</h1>
          <p className="quiz-instructions">
            Listen to the sound and pick the correct picture!
          </p>
          <div className="quiz-stats">
            <p className="quiz-stat">
              <span className="stat-label">Total Pictures:</span>
              <span className="stat-value">{pairs.length}</span>
            </p>
          </div>
          <Button
            onClick={startQuiz}
            variant="primary"
            size="large"
            className="quiz-start-button"
          >
            Start Quiz
          </Button>
        </div>
      </div>
    );
  }

  // Show results screen
  if (showResults) {
    const percentage = Math.round((score / questionsAnswered) * 100);
    let emoji = '🌟';
    let message = 'Great job!';

    if (percentage >= 90) {
      emoji = '🏆';
      message = 'Amazing! Perfect score!';
    } else if (percentage >= 70) {
      emoji = '🌟';
      message = 'Excellent work!';
    } else if (percentage >= 50) {
      emoji = '👍';
      message = 'Good effort!';
    } else {
      emoji = '💪';
      message = 'Keep practicing!';
    }

    return (
      <div className="quiz-mode">
        <div className="quiz-results">
          <h1 className="quiz-title">Quiz Complete!</h1>
          <div className="results-emoji">{emoji}</div>
          <h2 className="results-message">{message}</h2>
          <div className="results-score">
            <p className="score-text">
              You got <span className="score-number">{score}</span> out of{' '}
              <span className="score-number">{questionsAnswered}</span> correct!
            </p>
            <p className="score-percentage">{percentage}%</p>
          </div>
          <div className="results-buttons">
            <Button
              onClick={restartQuiz}
              variant="primary"
              size="large"
            >
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Show quiz question
  return (
    <div className="quiz-mode">
      <div className="quiz-header">
        <div className="quiz-progress">
          <span className="progress-text">
            Question {questionsAnswered + 1} of {Math.min(pairs.length, 10)}
          </span>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((questionsAnswered) / Math.min(pairs.length, 10)) * 100}%` }}
            />
          </div>
        </div>
        <div className="quiz-score">
          Score: <span className="score-number">{score}</span>
        </div>
      </div>

      <div className="quiz-question">
        <h2 className="question-title">Listen and pick the correct picture!</h2>

        <div className="audio-player">
          <Button
            onClick={playQuestionAudio}
            variant="primary"
            size="large"
            className="play-audio-button"
            disabled={isAnswered}
          >
            🔊 Play Sound
          </Button>
        </div>

        {feedback && (
          <div className={`quiz-feedback ${feedback.type}`}>
            <p className="feedback-message">{feedback.message}</p>
          </div>
        )}

        <div className="quiz-options">
          {options.map((option) => (
            <button
              key={option.id}
              className={`quiz-option ${
                isAnswered && option.id === currentQuestion.correct.id
                  ? 'quiz-option-correct'
                  : isAnswered
                  ? 'quiz-option-disabled'
                  : ''
              }`}
              onClick={() => handleAnswer(option)}
              disabled={isAnswered}
            >
              <img
                src={option.imageUrl}
                alt={option.name}
                className="quiz-option-image"
              />
              <span className="quiz-option-name">{option.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizMode;
