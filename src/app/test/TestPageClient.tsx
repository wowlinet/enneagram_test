'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { questions, calculateEnneagramType } from '@/data/questions';
import { ArrowLeft, ArrowRight, Check, Clock3, Sunrise } from 'lucide-react'
import s from './test.module.css'

const options = ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree']

const TestPageClient = () => {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(0));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timer = useRef<ReturnType<typeof setTimeout>>()
  useEffect(() => () => clearTimeout(timer.current), [])

  const handleAnswer = (value: number) => {
    clearTimeout(timer.current)
    const updated = [...answers]
    updated[currentQuestion] = value
    setAnswers(updated)
    timer.current = setTimeout(() => {
      if (isLastQuestion) submitTestWithAnswers(updated)
      else nextQuestion()
    }, 300)
  }

  const nextQuestion = () => {
    clearTimeout(timer.current)
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    clearTimeout(timer.current)
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  // 生成唯一ID的函数
  const generateUniqueId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  const submitTestWithAnswers = async (answersToSubmit: number[]) => {
    if (answersToSubmit.some(answer => answer === 0)) {
      alert('Please answer all questions before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = calculateEnneagramType(answersToSubmit);
      
      // 生成唯一ID
      const testId = generateUniqueId();
      
      // 准备要保存的数据
      const testResult = {
        id: testId,
        answers: answersToSubmit,
        personality_type: result.type,
        scores: result.scores,
        created_at: new Date().toISOString()
      };

      // 保存到 localStorage
      try {
        // 获取现有的测试结果
        const existingResults = localStorage.getItem('enneagram_test_results');
        const results = existingResults ? JSON.parse(existingResults) : [];
        
        // 添加新的测试结果
        results.push(testResult);
        
        // 保存回 localStorage
        localStorage.setItem('enneagram_test_results', JSON.stringify(results));
        
        // 同时保存当前测试结果以便结果页面访问
        localStorage.setItem(`enneagram_test_result_${testId}`, JSON.stringify(testResult));
        
        // 重定向到结果页面 - 成功跳转后直接返回，避免执行 finally 块
        router.push(`/results/${testId}`);
        return; // 立即返回，避免执行 finally 块中的状态重置
      } catch (storageError) {
        console.error('Error saving to localStorage:', storageError);
        alert('Error saving test result. Please try again.');
        setIsSubmitting(false);
        return;
      }
    } catch (error) {
      console.error('Error submitting test:', error);
      alert('Error submitting test. Please try again.');
      setIsSubmitting(false);
    }
  };

  const submitTest = async () => {
    clearTimeout(timer.current)
    await submitTestWithAnswers(answers);
  };

  const isLastQuestion = currentQuestion === questions.length - 1
  const currentAnswer = answers[currentQuestion]
  const progress = Math.round(100 * answers.filter(Boolean).length / questions.length)

  return (
    <section className={s.assessment} data-clarity-mask="True">
      <div className="eyebrow justify-center"><Sunrise size={23}/> Free Enneagram Test</div>
      <div className={s.sheet}>
        <div className={s.progress}>
          <span>Question {currentQuestion + 1} of {questions.length}</span>
          <span>{progress}% complete</span>
        </div>
        <div className={s.track} role="progressbar" aria-label="Test completion" aria-valuenow={progress}>
          <div style={{ width: `${progress}%` }}/>
        </div>

        <h1 id="statement" aria-live="polite" aria-atomic="true">
          “{questions[currentQuestion].text}”
        </h1>
        <div className={s.scale} role="group" aria-labelledby="statement">
          {options.map((label, index) => (
            <button key={label} className={s.choice} disabled={isSubmitting}
              aria-pressed={currentAnswer === index + 1}
              onClick={() => handleAnswer(index + 1)}>
              <span className={s.ring} aria-hidden="true">
                {currentAnswer === index + 1 && <Check strokeWidth={2.5}/>}
              </span>
              <span className={s.caption}>{label}</span>
            </button>
          ))}
        </div>

        <div className={s.controls}>
          <button onClick={prevQuestion} disabled={!currentQuestion || isSubmitting}>
            <ArrowLeft size={18}/>Back
          </button>
          {currentAnswer ? (
            <button onClick={isLastQuestion ? submitTest : nextQuestion} disabled={isSubmitting}>
              {isSubmitting ? 'Saving…' : isLastQuestion ? 'See results' : 'Next'}<ArrowRight size={18}/>
            </button>
          ) : (
            <span><Clock3 size={16}/>5–10 min · Free results</span>
          )}
        </div>
      </div>
    </section>
  )
}

export default TestPageClient
