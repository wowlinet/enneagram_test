'use client';

import Link from 'next/link'
import { SymbolArt, palette } from '@/components/Design'
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { personalityTypes, LocalPersonalityType } from '@/data/personality-types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Share2, Download, BookOpen, ArrowLeft } from 'lucide-react';

interface TestResult {
  id: string;
  answers: number[];
  personality_type: number;
  scores: { [key: string]: number };
  created_at: string;
}

interface RadarData {
  type: string;
  score: number;
  fullMark: number;
}

const ResultsPage = () => {
  const params = useParams();
  const router = useRouter();
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [personalityType, setPersonalityType] = useState<LocalPersonalityType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = () => {
      try {
        // 从 localStorage 获取测试结果
        const resultData = localStorage.getItem(`enneagram_test_result_${params.id}`);
        
        if (!resultData) {
          setError('Test result not found');
          setLoading(false);
          return;
        }

        const result: TestResult = JSON.parse(resultData);
        setTestResult(result);

        // 获取对应的人格类型数据
        const typeData = personalityTypes.find(type => type.type_number === result.personality_type);
        
        if (!typeData) {
          setError('Personality type data not found');
          setLoading(false);
          return;
        }

        setPersonalityType(typeData);
        setLoading(false);
      } catch (err) {
        setError('Failed to load results');
        console.error('Error fetching results:', err);
        setLoading(false);
      }
    };

    if (params.id) {
      fetchResults();
    }
  }, [params.id]);

  const getRadarData = (): RadarData[] => {
    if (!testResult) return [];

    return Object.values(testResult.scores).map((value, i) => ({
      type: String(i + 1),
      score: value as number,
      fullMark: 25
    }));
  };

  const shareResults = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `My Enneagram Type: ${personalityType?.title}`,
          text: `I just discovered I'm ${personalityType?.title}! Take the test to find your type.`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Results link copied to clipboard!');
    }
  };

  const downloadResults = () => {
    if (!testResult || !personalityType) return;

    const content = `
Enneagram Test Results
===================

Your Type: ${personalityType.title}

Description: ${personalityType.description}

Strengths: ${personalityType.strengths.join(', ')}

Growth Areas: ${personalityType.growth_areas.join(', ')}

Core Motivation: ${personalityType.characteristics.core_motivation}

Basic Fear: ${personalityType.characteristics.basic_fear}

Test Date: ${new Date(testResult.created_at).toLocaleDateString()}
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `enneagram-results-type-${personalityType.type_number}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) return <div className="center-state" role="status">Loading your report…</div>
  if (error || !testResult || !personalityType) {
    return <section className="editorial center-state">
      <h1>Report <em>unavailable</em></h1>
      <p className="my-6">{error}. Open your report in the browser where you took the test.</p>
      <Link href="/test" className="pill">Take the test</Link>
    </section>
  }

  const radarData = getRadarData()
  const index = personalityType.type_number - 1
  return (
    <div className="editorial report shell section-space" data-clarity-mask="True">
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <Link href="/" className="flex items-center mr-auto text-sm gap-2"><ArrowLeft size={17}/>Home</Link>
        <button className="pill quiet gap-2" onClick={shareResults}><Share2 size={16}/>Share</button>
        <button className="pill gap-2" onClick={downloadResults}><Download size={16}/>Download</button>
      </div>
      <header className="text-center mb-12">
        <div className="mx-auto w-24 mb-5" style={{ color: palette[index] }}><SymbolArt index={index}/></div>
        <div className="eyebrow justify-center">Basic report · Type {personalityType.type_number}</div>
        <h1 className="my-4">{personalityType.title}</h1>
        <p className="max-w-2xl mx-auto text-lg">{personalityType.description}</p>
      </header>
      <div className="grid md:grid-cols-2 gap-6">
        <section className="panel min-w-0">
          <h2 className="text-center">Your nine scores</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="72%">
                <PolarGrid stroke="#c3d4cd"/>
                <PolarAngleAxis dataKey="type" tick={{ fontSize: 13, fill: '#123f3c' }}/>
                <PolarRadiusAxis domain={[0,25]} tickCount={6} tick={false} axisLine={false}/>
                <Radar name="Score" dataKey="score" stroke="#11645a" fill="#11645a" fillOpacity={0.2}
                  strokeWidth={2} dot={{ fill:'#b54925', r:4 }}/>
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <ol className="grid grid-cols-3 gap-2 text-xs">
            {radarData.map(item => <li key={item.type} className="text-center rounded-lg bg-sage py-2">
              Type {item.type} <strong>{item.score}</strong>
            </li>)}
          </ol>
          <p className="mt-3 text-sm text-center">Each type is scored out of 25.</p>
        </section>
        <div className="grid gap-6">
          <section className="panel"><h2 className="mb-4">Core motivation</h2>
            <p>{personalityType.characteristics.core_motivation}</p></section>
          <section className="panel"><h2 className="mb-4">Basic fear</h2>
            <p>{personalityType.characteristics.basic_fear}</p></section>
        </div>
        {[personalityType.strengths, personalityType.growth_areas].map((items,i) =>
          <section key={i} className="panel" style={{background:i ? 'var(--cream)' : 'var(--sage)'}}>
            <h2 className="mb-4">{i ? 'Growth areas' : 'Your strengths'}</h2>
            <ul className="list-disc ml-5 space-y-2">{items.map(item => <li key={item}>{item}</li>)}</ul>
          </section>)}
      </div>
      <section className="panel mt-6 text-center">
        <h2>Explore your patterns</h2>
        <p className="my-5">Read more about your type or preview the professional report.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/#reports" className="pill">Compare reports</Link>
          <Link href="/articles" className="pill quiet gap-2"><BookOpen size={18}/>Explore articles</Link>
        </div>
      </section>
    </div>
  )
}

export default ResultsPage
