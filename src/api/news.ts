import IMAGE1 from '@/assets/images/mock/news/news-1.png';
import IMAGE2 from '@/assets/images/mock/news/news-2.png';
import IMAGE3 from '@/assets/images/mock/news/news-3.png';
import IMAGE4 from '@/assets/images/mock/news/news-4.png';
import IMAGE5 from '@/assets/images/mock/news/news-5.png';
import IMAGE6 from '@/assets/images/mock/news/news-6.png';

export type NewsItem = {
  id: number;
  title: string;
  summary: string;
  description: string;
  image?: string;
  date: string;
  author: string;
};

const mockNews: NewsItem[] = [
  {
    id: 1,
    title: 'Markets on edge as global inflation concerns return',
    summary: 'Investors remain cautious as new economic data revives fears of prolonged inflation and slower global growth.',
    description: `<p>Consumers are delaying electric vehicle purchases as charging availability and rising costs continue to raise concerns, despite strong long-term market forecasts.</p>
        <p>Electric vehicle (EV) sales have shown signs of slowing in several key markets, highlighting growing consumer hesitation around charging infrastructure and overall ownership costs. While demand for electric cars remains significantly higher than just a few years ago, recent data suggests that adoption is no longer accelerating at the pace many manufacturers had anticipated.</p>
        <p>One of the primary challenges remains the limited availability of reliable public charging stations. In urban areas, drivers often face long wait times, while in rural regions charging networks are still sparse or nonexistent. This lack of consistency has made potential buyers more cautious, particularly those who rely on long-distance travel or do not have access to home charging.</p>
        <p>Cost concerns are also playing a major role. Although battery prices have gradually decreased, electric vehicles often still carry higher upfront costs compared to traditional combustion-engine cars. In addition, rising electricity prices in some regions have reduced the perceived savings of switching to electric.</p>
        <p><q>“Range anxiety is no longer the only issue — convenience and cost predictability are becoming equally important for consumers,” said an industry analyst.</q></p>
        <p>Automakers and governments continue to invest heavily in expanding charging infrastructure, with new fast-charging networks and incentives planned for the coming years. Several manufacturers have also announced more affordable models aimed at first-time EV buyers.</p>
        <p>Despite the current slowdown, experts remain optimistic about the long-term outlook for electric vehicles. Stricter emissions regulations, technological advancements, and ongoing infrastructure development are expected to support renewed growth in the market over the next decade.</p>
        <p>For now, however, the pace of adoption appears to be entering a more cautious phase, as consumers weigh environmental benefits against practical, everyday considerations.</p>`,
    image: IMAGE1,
    date: '2026-01-05',
    author: 'John Doe',
  },
  {
    id: 2,
    title: 'Tech giants face growing pressure over AI regulation',
    summary: 'Governments worldwide are increasing scrutiny on artificial intelligence, calling for clearer rules and accountability.',
    description: `<p>Consumers are delaying electric vehicle purchases as charging availability and rising costs continue to raise concerns, despite strong long-term market forecasts.</p>
        <p>Electric vehicle (EV) sales have shown signs of slowing in several key markets, highlighting growing consumer hesitation around charging infrastructure and overall ownership costs. While demand for electric cars remains significantly higher than just a few years ago, recent data suggests that adoption is no longer accelerating at the pace many manufacturers had anticipated.</p>
        <p>One of the primary challenges remains the limited availability of reliable public charging stations. In urban areas, drivers often face long wait times, while in rural regions charging networks are still sparse or nonexistent. This lack of consistency has made potential buyers more cautious, particularly those who rely on long-distance travel or do not have access to home charging.</p>
        <p>Cost concerns are also playing a major role. Although battery prices have gradually decreased, electric vehicles often still carry higher upfront costs compared to traditional combustion-engine cars. In addition, rising electricity prices in some regions have reduced the perceived savings of switching to electric.</p>
        <p><q>“Range anxiety is no longer the only issue — convenience and cost predictability are becoming equally important for consumers,” said an industry analyst.</q></p>
        <p>Automakers and governments continue to invest heavily in expanding charging infrastructure, with new fast-charging networks and incentives planned for the coming years. Several manufacturers have also announced more affordable models aimed at first-time EV buyers.</p>
        <p>Despite the current slowdown, experts remain optimistic about the long-term outlook for electric vehicles. Stricter emissions regulations, technological advancements, and ongoing infrastructure development are expected to support renewed growth in the market over the next decade.</p>
        <p>For now, however, the pace of adoption appears to be entering a more cautious phase, as consumers weigh environmental benefits against practical, everyday considerations.</p>`,
    image: IMAGE2,
    date: '2026-01-07',
    author: 'Jane Smith',
  },
  {
    id: 3,
    title: 'Healthcare systems adapt to rising demand for mental health support',
    summary: 'Public and private providers are expanding services as awareness and demand continue to grow across multiple regions.',
    description: `<p>Consumers are delaying electric vehicle purchases as charging availability and rising costs continue to raise concerns, despite strong long-term market forecasts.</p>
        <p>Electric vehicle (EV) sales have shown signs of slowing in several key markets, highlighting growing consumer hesitation around charging infrastructure and overall ownership costs. While demand for electric cars remains significantly higher than just a few years ago, recent data suggests that adoption is no longer accelerating at the pace many manufacturers had anticipated.</p>
        <p>One of the primary challenges remains the limited availability of reliable public charging stations. In urban areas, drivers often face long wait times, while in rural regions charging networks are still sparse or nonexistent. This lack of consistency has made potential buyers more cautious, particularly those who rely on long-distance travel or do not have access to home charging.</p>
        <p>Cost concerns are also playing a major role. Although battery prices have gradually decreased, electric vehicles often still carry higher upfront costs compared to traditional combustion-engine cars. In addition, rising electricity prices in some regions have reduced the perceived savings of switching to electric.</p>
        <p><q>“Range anxiety is no longer the only issue — convenience and cost predictability are becoming equally important for consumers,” said an industry analyst.</q></p>
        <p>Automakers and governments continue to invest heavily in expanding charging infrastructure, with new fast-charging networks and incentives planned for the coming years. Several manufacturers have also announced more affordable models aimed at first-time EV buyers.</p>
        <p>Despite the current slowdown, experts remain optimistic about the long-term outlook for electric vehicles. Stricter emissions regulations, technological advancements, and ongoing infrastructure development are expected to support renewed growth in the market over the next decade.</p>
        <p>For now, however, the pace of adoption appears to be entering a more cautious phase, as consumers weigh environmental benefits against practical, everyday considerations.</p>`,
    image: IMAGE3,
    date: '2026-01-09',
    author: 'Alice Johnson',
  },
  {
    id: 4,
    title: 'Electric vehicle sales slow amid charging infrastructure concerns',
    summary: 'Despite long-term growth, consumers remain hesitant due to limited charging availability and high costs.',
    description: `<p>Consumers are delaying electric vehicle purchases as charging availability and rising costs continue to raise concerns, despite strong long-term market forecasts.</p>
        <p>Electric vehicle (EV) sales have shown signs of slowing in several key markets, highlighting growing consumer hesitation around charging infrastructure and overall ownership costs. While demand for electric cars remains significantly higher than just a few years ago, recent data suggests that adoption is no longer accelerating at the pace many manufacturers had anticipated.</p>
        <p>One of the primary challenges remains the limited availability of reliable public charging stations. In urban areas, drivers often face long wait times, while in rural regions charging networks are still sparse or nonexistent. This lack of consistency has made potential buyers more cautious, particularly those who rely on long-distance travel or do not have access to home charging.</p>
        <p>Cost concerns are also playing a major role. Although battery prices have gradually decreased, electric vehicles often still carry higher upfront costs compared to traditional combustion-engine cars. In addition, rising electricity prices in some regions have reduced the perceived savings of switching to electric.</p>
        <p><q>“Range anxiety is no longer the only issue — convenience and cost predictability are becoming equally important for consumers,” said an industry analyst.</q></p>
        <p>Automakers and governments continue to invest heavily in expanding charging infrastructure, with new fast-charging networks and incentives planned for the coming years. Several manufacturers have also announced more affordable models aimed at first-time EV buyers.</p>
        <p>Despite the current slowdown, experts remain optimistic about the long-term outlook for electric vehicles. Stricter emissions regulations, technological advancements, and ongoing infrastructure development are expected to support renewed growth in the market over the next decade.</p>
        <p>For now, however, the pace of adoption appears to be entering a more cautious phase, as consumers weigh environmental benefits against practical, everyday considerations.</p>`,
    image: IMAGE4,
    date: '2026-01-05',
    author: 'Eddie Munson',
  },
  {
    id: 5,
    title: 'Major streaming platforms rethink content strategies',
    summary: 'Media companies are adjusting production and release plans in response to changing viewer habits.',
    description: `<p>Consumers are delaying electric vehicle purchases as charging availability and rising costs continue to raise concerns, despite strong long-term market forecasts.</p>
        <p>Electric vehicle (EV) sales have shown signs of slowing in several key markets, highlighting growing consumer hesitation around charging infrastructure and overall ownership costs. While demand for electric cars remains significantly higher than just a few years ago, recent data suggests that adoption is no longer accelerating at the pace many manufacturers had anticipated.</p>
        <p>One of the primary challenges remains the limited availability of reliable public charging stations. In urban areas, drivers often face long wait times, while in rural regions charging networks are still sparse or nonexistent. This lack of consistency has made potential buyers more cautious, particularly those who rely on long-distance travel or do not have access to home charging.</p>
        <p>Cost concerns are also playing a major role. Although battery prices have gradually decreased, electric vehicles often still carry higher upfront costs compared to traditional combustion-engine cars. In addition, rising electricity prices in some regions have reduced the perceived savings of switching to electric.</p>
        <p><q>“Range anxiety is no longer the only issue — convenience and cost predictability are becoming equally important for consumers,” said an industry analyst.</q></p>
        <p>Automakers and governments continue to invest heavily in expanding charging infrastructure, with new fast-charging networks and incentives planned for the coming years. Several manufacturers have also announced more affordable models aimed at first-time EV buyers.</p>
        <p>Despite the current slowdown, experts remain optimistic about the long-term outlook for electric vehicles. Stricter emissions regulations, technological advancements, and ongoing infrastructure development are expected to support renewed growth in the market over the next decade.</p>
        <p>For now, however, the pace of adoption appears to be entering a more cautious phase, as consumers weigh environmental benefits against practical, everyday considerations.</p>`,
    image: IMAGE5,
    date: '2026-01-05',
    author: 'Michael Brown',
  },
  {
    id: 6,
    title: 'Severe weather disrupts travel across parts of Europe',
    summary: 'Heavy storms and flooding have caused delays and cancellations, affecting thousands of passengers.',
    description: `<p>Consumers are delaying electric vehicle purchases as charging availability and rising costs continue to raise concerns, despite strong long-term market forecasts.</p>
        <p>Electric vehicle (EV) sales have shown signs of slowing in several key markets, highlighting growing consumer hesitation around charging infrastructure and overall ownership costs. While demand for electric cars remains significantly higher than just a few years ago, recent data suggests that adoption is no longer accelerating at the pace many manufacturers had anticipated.</p>
        <p>One of the primary challenges remains the limited availability of reliable public charging stations. In urban areas, drivers often face long wait times, while in rural regions charging networks are still sparse or nonexistent. This lack of consistency has made potential buyers more cautious, particularly those who rely on long-distance travel or do not have access to home charging.</p>
        <p>Cost concerns are also playing a major role. Although battery prices have gradually decreased, electric vehicles often still carry higher upfront costs compared to traditional combustion-engine cars. In addition, rising electricity prices in some regions have reduced the perceived savings of switching to electric.</p>
        <p><q>“Range anxiety is no longer the only issue — convenience and cost predictability are becoming equally important for consumers,” said an industry analyst.</q></p>
        <p>Automakers and governments continue to invest heavily in expanding charging infrastructure, with new fast-charging networks and incentives planned for the coming years. Several manufacturers have also announced more affordable models aimed at first-time EV buyers.</p>
        <p>Despite the current slowdown, experts remain optimistic about the long-term outlook for electric vehicles. Stricter emissions regulations, technological advancements, and ongoing infrastructure development are expected to support renewed growth in the market over the next decade.</p>
        <p>For now, however, the pace of adoption appears to be entering a more cautious phase, as consumers weigh environmental benefits against practical, everyday considerations.</p>`,
    image: IMAGE6,
    date: '2026-01-03',
    author: 'Sarah Lee',
  },
];

export async function fetchNews(): Promise<NewsItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  
  return mockNews;
}