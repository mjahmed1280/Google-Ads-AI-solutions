import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Play, CheckCircle, RefreshCw, BarChart2, AlertCircle } from 'lucide-react';

interface SimulatorProps {
  toolId: string;
}

export default function PlaygroundSimulator({ toolId }: SimulatorProps) {
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  // GIGA state
  const [gigaKeywords, setGigaKeywords] = useState('jeans, sneakers');
  const [gigaLanguage, setGigaLanguage] = useState('English');
  const [gigaOutput, setGigaOutput] = useState<any>(null);

  // FeedGen state
  const [feedTitle, setFeedTitle] = useState("2XU Men's Swimmers Compression Long Sleeve Top");
  const [feedDesc, setFeedDesc] = useState("Lightweight, black PWX fabric, comfortable fit, UPF-50 protection.");
  const [feedAttrs, setFeedAttrs] = useState({ color: 'Not Specified', size: 'M' });
  const [feedOutput, setFeedOutput] = useState<any>(null);

  // Description Genius state
  const [specColor, setSpecColor] = useState('Midnight Black');
  const [specMaterial, setSpecMaterial] = useState('Premium Nappa Leather');
  const [specPrice, setSpecPrice] = useState('$250');
  const [descOutput, setDescOutput] = useState('');

  // Copycat state
  const [competitorCopy, setCompetitorCopy] = useState("Buy cheap running shoes today. 50% discount on all items!");
  const [brandTone, setBrandTone] = useState("Inspiring & Athletic");
  const [copycatOutput, setCopycatOutput] = useState<string[]>([]);

  // RSA AI Generator state
  const [rsaKeywords, setRsaKeywords] = useState("organic coffee, fresh espresso beans");
  const [rsaStrength, setRsaStrength] = useState<'Poor' | 'Good' | 'Excellent'>('Poor');
  const [rsaOutput, setRsaOutput] = useState<any>(null);

  // Topic Mine state
  const [trendTopic, setTrendTopic] = useState("#CyberpunkTechWear");
  const [topicOutput, setTopicOutput] = useState<any>(null);

  const runSimulation = () => {
    setLoading(true);
    setCompleted(false);
    setTimeout(() => {
      setLoading(false);
      setCompleted(true);

      if (toolId === 'giga') {
        const keywords = gigaKeywords
          .split(',')
          .map((k) => k.trim())
          .filter((k) => k.length > 0);
        
        const kw1 = keywords[0] || 'jeans';
        const kw2 = keywords[1] || 'sneakers';
        const kw3 = keywords[2] || 'apparel';

        const cap1 = kw1.charAt(0).toUpperCase() + kw1.slice(1);
        const cap2 = kw2.charAt(0).toUpperCase() + kw2.slice(1);
        const cap3 = kw3.charAt(0).toUpperCase() + kw3.slice(1);

        const keywordsText = gigaKeywords.toLowerCase();
        let industry = 'general';
        if (/car|suv|vehicle|auto|motor|truck|drive|electric|tesla|engine|wheel|hybrid|manual/i.test(keywordsText)) {
          industry = 'automotive';
        } else if (/tech|phone|laptop|gadget|computer|software|device|app|digital|camera|audio|wireless|bluetooth|cloud/i.test(keywordsText)) {
          industry = 'tech';
        } else if (/coffee|cafe|food|bean|brew|drink|roast|tea|organic|gourmet|flavor|restaurant|pizza|bakery|dining/i.test(keywordsText)) {
          industry = 'food';
        } else if (/hotel|travel|flight|trip|vacation|resort|booking|tour|destination|beach|island/i.test(keywordsText)) {
          industry = 'travel';
        } else if (/gym|fitness|workout|health|diet|running|exercise|yoga|supplement|sport/i.test(keywordsText)) {
          industry = 'fitness';
        } else if (/jeans|shoes|sneakers|apparel|clothing|t-shirt|jacket|wear|fashion|retro|fit/i.test(keywordsText)) {
          industry = 'clothing';
        }

        let trends: any[] = [];
        let campaigns: any[] = [];

        if (gigaLanguage === 'Spanish') {
          if (industry === 'automotive') {
            trends = [
              { query: `híbridos ecológicos ${kw1}`, growth: '+180% anual', vol: '150k/mes' },
              { query: `${kw2} de lujo inteligentes`, growth: '+250% anual', vol: '320k/mes' },
              { query: `rendimiento deportivo ${kw3}`, growth: '+110% anual', vol: '90k/mes' }
            ];
            campaigns = [
              {
                title: `Alerta de Tendencia: ${cap1} Inteligente & ${cap2}`,
                adGroup: `Modernos ${cap2} & ${cap1}`,
                keywords: [`comprar ${kw1} híbrido`, `mejor ${kw2} eléctrico`, `${kw3} de alto rendimiento`],
                headlines: [`Próxima Gen de ${cap1}`, `${cap2} Inteligente y Veloz`, `Descubre ${cap3} de Lujo`],
                desc: `Experimenta el máximo rendimiento y seguridad con la nueva tecnología de ${kw1} y ${kw2}. Diseñados para una conducción inteligente y sostenible. Agenda tu prueba.`
              }
            ];
          } else if (industry === 'tech') {
            trends = [
              { query: `${kw1} inalámbrico de alta velocidad`, growth: '+150% anual', vol: '180k/mes' },
              { query: `${kw2} portátil inteligente`, growth: '+280% anual', vol: '410k/mes' },
              { query: `servicios en la nube ${kw3}`, growth: '+95% anual', vol: '110k/mes' }
            ];
            campaigns = [
              {
                title: `Alerta de Tendencia: Innovación ${cap1} & ${cap2}`,
                adGroup: `Dispositivos Premium ${cap2}`,
                keywords: [`comprar ${kw1} online`, `mejores ${kw2} portátiles`, `soluciones ${kw3}`],
                headlines: [`Tecnología ${cap1} Avanzada`, `${cap2} Inteligente Premium`, `Actualiza tu ${cap3}`],
                desc: `Optimiza tu rutina diaria con nuestros dispositivos de ${kw1} y ${kw2}. Equipados con procesadores de última generación y diseño premium. Envío gratis.`
              }
            ];
          } else if (industry === 'food') {
            trends = [
              { query: `${kw1} artesanal y orgánico`, growth: '+140% anual', vol: '95k/mes' },
              { query: `${kw2} recién preparado cerca de mí`, growth: '+220% anual', vol: '380k/mes' },
              { query: `recetas gourmet ${kw3}`, growth: '+85% anual', vol: '75k/mes' }
            ];
            campaigns = [
              {
                title: `Alerta de Tendencia: Premium ${cap1} & ${cap2}`,
                adGroup: `Estilo de Vida ${cap1}`,
                keywords: [`pedir ${kw1} gourmet`, `${kw2} fresco tostado`, `${kw3} artesanal`],
                headlines: [`${cap1} 100% Orgánico`, `${cap2} Intenso y Robusto`, `Experiencia de Sabor ${cap3}`],
                desc: `Siente el aroma profundo y el sabor espectacular de nuestra selección de ${kw1} y ${kw2}. Tostados artesanalmente y entregados frescos a tu puerta.`
              }
            ];
          } else if (industry === 'travel') {
            trends = [
              { query: `${kw1} todo incluido de lujo`, growth: '+190% anual', vol: '130k/mes' },
              { query: `ofertas dinámicas de ${kw2}`, growth: '+240% anual', vol: '290k/mes' },
              { query: `destinos de viaje ${kw3}`, growth: '+115% anual', vol: '85k/mes' }
            ];
            campaigns = [
              {
                title: `Alerta de Tendencia: Viaje ${cap1} & ${cap2}`,
                adGroup: `Escapadas Exclusivas ${cap2}`,
                keywords: [`reservar ${kw1}`, `mejores ofertas ${kw2}`, `guía de viaje ${kw3}`],
                headlines: [`${cap1} de Lujo Personalizado`, `${cap2} Vibrante y Divertido`, `Planea tu ${cap3} Hoy`],
                desc: `Descubre tu próximo destino de ensueño. Reserva experiencias de ${kw1} y ${kw2} diseñadas a medida para el máximo confort y descanso. ¡Reserva hoy!`
              }
            ];
          } else if (industry === 'fitness') {
            trends = [
              { query: `entrenamientos de alta intensidad ${kw1}`, growth: '+170% anual', vol: '110k/mes' },
              { query: `${kw2} ergonómico de alto rendimiento`, growth: '+210% anual', vol: '250k/mes' },
              { query: `suplementos naturales ${kw3}`, growth: '+90% anual', vol: '70k/mes' }
            ];
            campaigns = [
              {
                title: `Alerta de Tendencia: Rendimiento ${cap1} & ${cap2}`,
                adGroup: `Equipamiento Active ${cap2}`,
                keywords: [`comprar ${kw1} fitness`, `mejor ${kw2} deportivo`, `nutrición ${kw3}`],
                headlines: [`Supera tus Límites con ${cap1}`, `${cap2} de Alto Rendimiento`, `Esenciales para ${cap3}`],
                desc: `Eleva tu entrenamiento con nuestra gama de ${kw1} y ${kw2}. Diseñados para una durabilidad excelente, comodidad superior y máximo rendimiento deportivo.`
              }
            ];
          } else if (industry === 'clothing') {
            trends = [
              { query: `tendencias de ${kw1} de tiro alto`, growth: '+140% anual', vol: '120k/mes' },
              { query: `${kw2} retro de suela gruesa`, growth: '+280% anual', vol: '450k/mes' },
              { query: `${kw3} impermeable y utilitario`, growth: '+95% anual', vol: '80k/mes' }
            ];
            campaigns = [
              {
                title: `Alerta de Tendencia: ${cap1} & ${cap2}`,
                adGroup: `Colección de ${cap1}`,
                keywords: [`comprar ${kw1}`, `mejores ${kw2}`, `${kw1} de moda`],
                headlines: [`Diseño de ${cap1} Exclusivo`, `Estilo y Durabilidad con ${cap2}`, `Colección de Moda Premium`],
                desc: `Encuentra la comodidad y el estilo perfecto con nuestra colección de ${kw1} y ${kw2}. Calidad garantizada. ¡Compra hoy con envío rápido!`
              }
            ];
          } else {
            trends = [
              { query: `${kw1} premium en tendencia`, growth: '+130% anual', vol: '100k/mes' },
              { query: `${kw2} personalizado económico`, growth: '+180% anual', vol: '210k/mes' },
              { query: `soluciones de ${kw3} modernas`, growth: '+85% anual', vol: '60k/mes' }
            ];
            campaigns = [
              {
                title: `Alerta de Tendencia: Innovación ${cap1} & ${cap2}`,
                adGroup: `Soluciones Premium ${cap2}`,
                keywords: [`mejor ${kw1}`, `comprar ${kw2} barato`, `${kw3} profesional`],
                headlines: [`Descubre ${cap1} de Calidad`, `${cap2} Diseñado a Medida`, `Tu Elección de ${cap3}`],
                desc: `Siente la diferencia con soluciones de ${kw1} y ${kw2} de la más alta calidad y confiabilidad. Diseñado para satisfacer tus necesidades exactas. Compra ahora.`
              }
            ];
          }
        } else if (gigaLanguage === 'Japanese') {
          if (industry === 'automotive') {
            trends = [
              { query: `エコフレンドリー ハイブリッド ${kw1}`, growth: '前年比+180%', vol: '150k/月' },
              { query: `スマート プレミアム ${kw2} 評判`, growth: '前年比+250%', vol: '320k/月' },
              { query: `高性能 スポーツ ${kw3} 仕様`, growth: '前年比+110%', vol: '90k/月' }
            ];
            campaigns = [
              {
                title: `トレンドアラート: インテリジェント ${kw1.toUpperCase()} & ${kw2.toUpperCase()}`,
                adGroup: `次世代 ${cap1} コレクション`,
                keywords: [`${kw1} ハイブリッド 購入`, `${kw2} 電気自動車`, `${kw3} 高性能`],
                headlines: [`次世代 ${cap1} テクノロジー`, `スマートな ${cap2} 体験`, `プレミアムな ${cap3} を発見`],
                desc: `最先端のインテリジェント技術を搭載した新しい ${kw1} と ${kw2} で、圧倒的な効率性と安全性、ドライビングパフォーマンスをご体感ください。`
              }
            ];
          } else if (industry === 'tech') {
            trends = [
              { query: `高速 ワイヤレス ${kw1}`, growth: '前年比+150%', vol: '180k/月' },
              { query: `スマート ポータブル ${kw2}`, growth: '前年比+280%', vol: '410k/月' },
              { query: `セキュア クラウド ${kw3}`, growth: '前年比+95%', vol: '110k/月' }
            ];
            campaigns = [
              {
                title: `トレンドアラート: 革新的な ${kw1.toUpperCase()} & ${kw2.toUpperCase()}`,
                adGroup: `プレミアム ${cap2} デバイス`,
                keywords: [`最新 ${kw1} スペック`, `${kw2} オンライン`, `${kw3} 信頼性`],
                headlines: [`次世代 ${cap1} テクノロジー`, `高音質 スマート ${cap2}`, `${cap3} をアップグレード`],
                desc: `最新のマイクロチップと洗練されたモダンデザインを特徴とする、最高評価 of ${kw1} および ${kw2}。スマートな日常を始めましょう。送料無料。`
              }
            ];
          } else if (industry === 'food') {
            trends = [
              { query: `オーガニック クラフト ${kw1}`, growth: '前年比+140%', vol: '95k/月' },
              { query: `近くの淹れたて ${kw2}`, growth: '前年比+220%', vol: '380k/月' },
              { query: `贅沢グルメ ${kw3}`, growth: '前年比+85%', vol: '75k/月' }
            ];
            campaigns = [
              {
                title: `トレンドアラート: プレミアム ${kw1.toUpperCase()} & ${kw2.toUpperCase()}`,
                adGroup: `厳選 ${cap1} & ${cap2}`,
                keywords: [`${kw1} 通販`, `${kw2} 焙煎 豆`, `最高級 ${kw3}`],
                headlines: [`100% オーガニック ${cap1}`, `香り高いコク深 ${cap2}`, `贅沢な ${cap3} 体験`],
                desc: `持続可能な農法で収穫された極上の ${kw1} と ${kw2}。マスターロースターが丁寧に焙煎した新鮮な味わいをご自宅にお届けします。初回送料無料。`
              }
            ];
          } else if (industry === 'travel') {
            trends = [
              { query: `ラグジュアリー オールインクルーシブ ${kw1}`, growth: '前年比+190%', vol: '130k/月' },
              { query: `お得な ${kw2} プラン`, growth: '前年比+240%', vol: '290k/月' },
              { query: `人気旅行先 ${kw3}`, growth: '前年比+115%', vol: '85k/月' }
            ];
            campaigns = [
              {
                title: `トレンドアラート: 厳選ツアー ${kw1.toUpperCase()} & ${kw2.toUpperCase()}`,
                adGroup: `特別 ${cap2} ゲッタウェイ`,
                keywords: [`${kw1} 予約`, `一番人気 ${kw2}`, `旅行 ガイド ${kw3}`],
                headlines: [`豪華カスタム ${cap1} 旅行`, `美しく活気溢れる ${cap2}`, `今すぐ ${cap3} の計画を`],
                desc: `次の思い出に残る冒険へ。極上の快適さとリラクゼーションのために設計された、特別な ${kw1} および ${kw2} 体験を今すぐご予約ください。`
              }
            ];
          } else if (industry === 'fitness') {
            trends = [
              { query: `高強度インターバル ${kw1}`, growth: '前年比+170%', vol: '110k/月' },
              { query: `人間工学 高性能 ${kw2}`, growth: '前年比+210%', vol: '250k/月' },
              { query: `ナチュラル オーガニック ${kw3}`, growth: '前年比+90%', vol: '70k/月' }
            ];
            campaigns = [
              {
                title: `トレンドアラート: 高パフォーマンス ${kw1.toUpperCase()} & ${kw2.toUpperCase()}`,
                adGroup: `プロフェッショナル ${cap2}`,
                keywords: [`フィットネス ${kw1} 器具`, `高性能 ${kw2} 通販`, `健康習慣 ${kw3}`],
                headlines: [`${cap1} で限界を再定義`, `高機能 ${cap2} で快適`, `健康な身体づくり ${cap3}`],
                desc: `科学的に設計された ${kw1} と ${kw2} で、あなたのトレーニングを次のレベルへ。優れた耐久性、快適性、究極のパフォーマンスを提供。`
              }
            ];
          } else if (industry === 'clothing') {
            trends = [
              { query: `ルーズフィット ${kw1} トレンド`, growth: '前年比+140%', vol: '120k/月' },
              { query: `レトロ 厚底 ${kw2} ブラック`, growth: '前年比+280%', vol: '450k/月' },
              { query: `防水 高機能 ${kw3}`, growth: '前年比+95%', vol: '80k/月' }
            ];
            campaigns = [
              {
                title: `トレンドアラート: ${kw1.toUpperCase()} & ${kw2.toUpperCase()}`,
                adGroup: `${cap1} コレクション`,
                keywords: [`${kw1} 通販`, `人気 ${kw2}`, `お勧め ${kw3}`],
                headlines: [`極上の ${cap1} コレクション`, `快適な ${cap2} で出かけよう`, `洗練されたモダンなデザイン`],
                desc: `新しい ${kw1} と ${kw2} をオンラインでチェック。細部までこだわり抜いた高品質アパレルを送料無料でお届けします。`
              }
            ];
          } else {
            trends = [
              { query: `注目のプレミアム ${kw1}`, growth: '前年比+130%', vol: '100k/月' },
              { query: `お手頃 カスタム ${kw2}`, growth: '前年比+180%', vol: '210k/月' },
              { query: `最新高機能 ${kw3} ソリューション`, growth: '前年比+85%', vol: '60k/月' }
            ];
            campaigns = [
              {
                title: `トレンドアラート: 革新的な ${kw1.toUpperCase()} & ${kw2.toUpperCase()}`,
                adGroup: `特選 ${cap2} ソリューション`,
                keywords: [`最高品質 ${kw1}`, `${kw2} お得な購入`, `${kw3} プロ仕様`],
                headlines: [`最高品質 ${cap1} を体験`, `特注デザイン ${cap2}`, `信頼の ${cap3} ブランド`],
                desc: `卓越した品質 and 信頼性を兼ね備えた最新の ${kw1} および ${kw2}。お客様のあらゆるニーズにお応えできるよう設計されています。ご注文はこちら。`
              }
            ];
          }
        } else {
          // English (Default)
          if (industry === 'automotive') {
            trends = [
              { query: `eco-friendly hybrid ${kw1}`, growth: '+180% YoY', vol: '150k/mo' },
              { query: `smart luxury ${kw2} reviews`, growth: '+250% YoY', vol: '320k/mo' },
              { query: `high performance ${kw3} specs`, growth: '+110% YoY', vol: '90k/mo' }
            ];
            campaigns = [
              {
                title: `Trend Alert: Intelligent ${cap1} & ${cap2}`,
                adGroup: `Modern ${cap2} & ${cap1}`,
                keywords: [`buy ${kw1} hybrid`, `best electric ${kw2}`, `high performance ${kw3}`],
                headlines: [`Next-Gen ${cap1} Experience`, `Intelligent ${cap2} Solutions`, `Discover Premium ${cap3}`],
                desc: `Experience unmatched efficiency, safety, and modern performance with our newest ${kw1} and ${kw2}. Engineered with cutting-edge drive intelligence. Schedule a virtual preview today.`
              }
            ];
          } else if (industry === 'tech') {
            trends = [
              { query: `high-speed wireless ${kw1}`, growth: '+150% YoY', vol: '180k/mo' },
              { query: `smart portable ${kw2}`, growth: '+280% YoY', vol: '410k/mo' },
              { query: `secure cloud-based ${kw3}`, growth: '+95% YoY', vol: '110k/mo' }
            ];
            campaigns = [
              {
                title: `Trend Alert: Innovative ${cap1} & ${cap2}`,
                adGroup: `Premium ${cap2} Devices`,
                keywords: [`latest ${kw1} specs`, `premium ${kw2} online`, `reliable ${kw3}`],
                headlines: [`Next-Gen ${cap1} Technology`, `Premium Intelligent ${cap2}`, `Upgrade to ${cap3}`],
                desc: `Unlock a smarter, faster daily routine with our top-rated ${kw1} and ${kw2}. Designed with cutting-edge microchips and sleek modern layouts. Order online today.`
              }
            ];
          } else if (industry === 'food') {
            trends = [
              { query: `organic artisanal ${kw1}`, growth: '+140% YoY', vol: '95k/mo' },
              { query: `freshly brewed ${kw2} near me`, growth: '+220% YoY', vol: '380k/mo' },
              { query: `gourmet custom ${kw3}`, growth: '+85% YoY', vol: '75k/mo' }
            ];
            campaigns = [
              {
                title: `Trend Alert: Premium ${cap1} & ${cap2}`,
                adGroup: `Artisanal ${cap1} & ${cap2}`,
                keywords: [`order ${kw1} online`, `fresh ${kw2} beans`, `gourmet ${kw3} roast`],
                headlines: [`100% Organic ${cap1}`, `Rich Robust ${cap2}`, `Crafted ${cap3} Experience`],
                desc: `Breathe in the deep, rich aroma of our sustainably sourced ${kw1} and ${kw2}. Roasted to perfection by master craftspeople. Enjoy free shipping on your first order.`
              }
            ];
          } else if (industry === 'travel') {
            trends = [
              { query: `luxury all-inclusive ${kw1}`, growth: '+190% YoY', vol: '130k/mo' },
              { query: `affordable dynamic ${kw2}`, growth: '+240% YoY', vol: '290k/mo' },
              { query: `last-minute ${kw3} deals`, growth: '+115% YoY', vol: '85k/mo' }
            ];
            campaigns = [
              {
                title: `Trend Alert: Curated ${cap1} & ${cap2}`,
                adGroup: `Exclusive ${cap2} Getaways`,
                keywords: [`book ${kw1} online`, `best local ${kw2}`, `affordable ${kw3}`],
                headlines: [`Luxury Custom ${cap1}`, `Scenic & Vibrant ${cap2}`, `Plan Your ${cap3} Today`],
                desc: `Discover your next memorable adventure. Book exclusive, curated ${kw1} and ${kw2} experiences designed for comfort and ultimate relaxation. Reserve your spot today.`
              }
            ];
          } else if (industry === 'fitness') {
            trends = [
              { query: `high-intensity ${kw1} programs`, growth: '+170% YoY', vol: '110k/mo' },
              { query: `ergonomic performance ${kw2}`, growth: '+210% YoY', vol: '250k/mo' },
              { query: `natural organic ${kw3}`, growth: '+90% YoY', vol: '70k/mo' }
            ];
            campaigns = [
              {
                title: `Trend Alert: Performance ${cap1} & ${cap2}`,
                adGroup: `Active Elite ${cap2}`,
                keywords: [`best ${kw1} gear`, `premium ${kw2} online`, `essential ${kw3}`],
                headlines: [`Redefine Your Limit with ${cap1}`, `High Performance ${cap2}`, `Essential ${cap3} Guide`],
                desc: `Elevate your fitness journey with our scientifically designed ${kw1} and ${kw2}. Optimized for durability, comfort, and elite performance. Elevate your potential today.`
              }
            ];
          } else if (industry === 'clothing') {
            trends = [
              { query: `loose fit straight leg ${kw1}`, growth: '+140% YoY', vol: '120k/mo' },
              { query: `retro chunky ${kw2} black`, growth: '+280% YoY', vol: '450k/mo' },
              { query: `waterproof utility ${kw3}`, growth: '+95% YoY', vol: '80k/mo' }
            ];
            campaigns = [
              {
                title: `Trend Alert: Retro ${cap1} & ${cap2}`,
                adGroup: `${cap2} Footwear & Apparel`,
                keywords: [`retro chunky ${kw2}`, `vintage ${kw1}`, `premium ${kw3} online`],
                headlines: [`Stylish ${cap2} Collection`, `Premium Quality ${cap1}`, `Browse Our ${cap3} Trends`],
                desc: `Step into comfort and style with our newest custom-designed ${kw1} and ${kw2}. Engineered for modern ergonomics. Free delivery over $50.`
              }
            ];
          } else {
            trends = [
              { query: `premium trending ${kw1}`, growth: '+130% YoY', vol: '100k/mo' },
              { query: `affordable customized ${kw2}`, growth: '+180% YoY', vol: '210k/mo' },
              { query: `high-quality modern ${kw3}`, growth: '+85% YoY', vol: '60k/mo' }
            ];
            campaigns = [
              {
                title: `Trend Alert: Innovative ${cap1} & ${cap2}`,
                adGroup: `Premium ${cap2} & ${cap1}`,
                keywords: [`best ${kw1} solutions`, `affordable ${kw2}`, `premium ${kw3} online`],
                headlines: [`Discover High-Quality ${cap1}`, `Custom Designed ${cap2}`, `Your Trusted ${cap3} Choice`],
                desc: `Experience the difference of premium quality and unmatched reliability. Our latest ${kw1} and ${kw2} solutions are engineered to meet your exact needs. Order today.`
              }
            ];
          }
        }

        setGigaOutput({ trends, campaigns });
      } else if (toolId === 'feedgen') {
        const words = feedTitle.split(' ');
        const color = feedTitle.toLowerCase().includes('black') ? 'Black' : feedTitle.toLowerCase().includes('white') ? 'White' : 'Midnight Slate';
        const size = feedTitle.toLowerCase().includes('large') || feedTitle.toLowerCase().includes(' l ') ? 'L' : 'M';
        
        const enrichedTitle = `${feedTitle.trim()}, ${color} Edition, Size ${size}, Optimized for High Conversion`;
        const enrichedDesc = `Experience unmatched style and performance with the ${feedTitle.trim()}. ${feedDesc.trim()} Perfectly designed for premium comfort, durability, and a highly flattering athletic look. Approved and optimized for standard Google Merchant Center (GMC) compliance.`;

        setFeedOutput({
          title: enrichedTitle,
          desc: enrichedDesc,
          attrs: { color: color, size: size, gmcStatus: 'Approved (Attributes populated)' }
        });
      } else if (toolId === 'description_genius') {
        setDescOutput(
          `This luxurious product in stunning ${specColor} is an exquisite and durable addition to any collection. Crafted from high-grade ${specMaterial} that provides exceptional natural comfort, breathability, and premium elegance, it is perfect for any stylish occasion. Available at ${specPrice}, this represents a classic investment in timeless fashion and premium craftsmanship. Hand washing and specialized care is recommended to preserve its pristine look.`
        );
      } else if (toolId === 'copycat') {
        const cleanCopy = competitorCopy.trim();
        let variations: string[] = [];
        if (brandTone === 'Inspiring & Athletic') {
          variations = [
            `Redefine Your Limits: ${cleanCopy.replace(/buy cheap/gi, 'Discover Premium').replace(/50% discount/gi, 'Exclusive Member Pricing')}`,
            `Built for Athletes: Elevate your performance with our elite activewear. Ready to move?`,
            `Engineered for the Unstoppable. Fuel your passion with seasonal activewear rewards!`,
            `Unlock Your Peak Potential. Premium quality designed for active performance.`
          ];
        } else if (brandTone === 'Premium & Editorial') {
          variations = [
            `An Icon Reimagined: ${cleanCopy.replace(/buy cheap/gi, 'Acquire timeless craftsmanship').replace(/50% discount/gi, 'A rare seasonal curated curation')}`,
            `Understated Elegance. Curated collections built from finest grade materials.`,
            `The Art of Modern Wardrobe: Sculpted silhouettes meeting premium comfort.`,
            `Uncompromising Quality: A thoughtful selection of dynamic modern wear.`
          ];
        } else if (brandTone === 'Corporate & Clear') {
          variations = [
            `Official Ad Campaign: ${cleanCopy.replace(/buy cheap/gi, 'Purchase optimized').replace(/50% discount/gi, 'Authorized 50% discount applied')}`,
            `Reliable & Tested Solutions. Industry-leading standards in utility and material durability.`,
            `Maximize Utility: Streamlined designs optimized for everyday professional usage.`,
            `Authorized Wholesale Supply. Place your order now for bulk custom pricing tiers.`
          ];
        } else {
          variations = [
            `Hey there! Quick heads up: ${cleanCopy.replace(/buy cheap/gi, 'Treat yourself to something amazing').replace(/50% discount/gi, 'a huge 50% off sweet deal')}`,
            `Meet your new favorite everyday essentials! Super comfy, durable, and ready for adventure.`,
            `You deserve the best. Grab these gorgeous styles at half the price today!`,
            `Made with lots of love and high-quality materials. Tell your friends and save big!`
          ];
        }
        setCopycatOutput(variations);
      } else if (toolId === 'rsa_generator') {
        const kws = rsaKeywords
          .split(',')
          .map((k) => k.trim())
          .filter((k) => k.length > 0);
        const kw1 = kws[0] || 'organic coffee';
        const kw2 = kws[1] || 'fresh espresso beans';
        const kw3 = kws[2] || 'gourmet roast';

        const cap1 = kw1.charAt(0).toUpperCase() + kw1.slice(1);
        const cap2 = kw2.charAt(0).toUpperCase() + kw2.slice(1);
        const cap3 = kw3.charAt(0).toUpperCase() + kw3.slice(1);

        setRsaStrength('Excellent');
        setRsaOutput({
          headlines: [
            `100% Pure ${cap1}`,
            `Premium ${cap2}`,
            `Rich Crafted ${cap3}`,
            `Shop ${cap1} Collections`,
            `Freshly Roasted ${cap2}`,
            `Best Price on ${cap3}`,
            `Sustainably Sourced & Fresh`,
            `Free Express Delivery Over $35`
          ],
          descriptions: [
            `Experience the deep aroma and exquisite flavor profile of certified ${kw1}.`,
            `Our ${kw2} are meticulously roasted in small batches and delivered fresh to your doorstep.`,
            `Indulge in premium quality ${kw3} that supports ethical farming communities worldwide.`,
            `Sip the difference with masterfully roasted coffee blends. Shop our exclusive sale today.`
          ]
        });
      } else if (toolId === 'topic_mine') {
        const cleanTopic = trendTopic.trim().replace(/^#/, '');
        const capTopic = cleanTopic.charAt(0).toUpperCase() + cleanTopic.slice(1);

        setTopicOutput({
          topic: `#${cleanTopic}`,
          insights: `A stunning 340% social signal spike discovered in trend: "${capTopic}", dark aesthetic searches, and responsive digital wear.`,
          headlines: [
            `Unlock the Future of ${capTopic}`,
            `Premium Custom ${capTopic} Designs`,
            `The Ultimate All-Weather Apparel`
          ],
          descriptions: [
            `Engineered specifically with premium water-repellent materials and tailored styling for ${capTopic}.`,
            `Stay ahead of the fashion curve with high-performance ${cleanTopic} collections. Available worldwide.`
          ]
        });
      }
    }, 1200);
  };

  return (
    <div id={`sim-box-${toolId}`} className="border border-white/10 bg-[#0A0A0B] rounded-xl p-4 md:p-6 shadow-sm mt-4">
      <div className="flex items-center justify-between mb-4">
        <h5 className="text-sm font-bold text-white flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          Interactive AI Tool Playground
        </h5>
        <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
          GCP Vertex AI / Gemini Simulation
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Parameters panel */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
              1. Config Parameters (Inputs)
            </span>

            {/* Render GIGA input */}
            {toolId === 'giga' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-350 mb-1">Keywords (Up to 20):</label>
                  <input
                    type="text"
                    value={gigaKeywords}
                    onChange={(e) => setGigaKeywords(e.target.value)}
                    className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-350 mb-1">Language & Location:</label>
                  <select
                    value={gigaLanguage}
                    onChange={(e) => setGigaLanguage(e.target.value)}
                    className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  >
                    <option value="English">English (Worldwide)</option>
                    <option value="Spanish">Spanish (LatAm)</option>
                    <option value="Japanese">Japanese (Japan)</option>
                  </select>
                </div>
              </>
            )}

            {/* Render FeedGen input */}
            {toolId === 'feedgen' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-350 mb-1">Raw GMC Product Title:</label>
                  <input
                    type="text"
                    value={feedTitle}
                    onChange={(e) => setFeedTitle(e.target.value)}
                    className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-350 mb-1">Raw Description:</label>
                  <textarea
                    rows={2}
                    value={feedDesc}
                    onChange={(e) => setFeedDesc(e.target.value)}
                    className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="font-semibold text-slate-400">Color:</span>
                    <span className="ml-1 text-slate-300 font-mono italic">{feedAttrs.color}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-400">Size:</span>
                    <span className="ml-1 text-slate-300 font-mono">{feedAttrs.size}</span>
                  </div>
                </div>
              </>
            )}

            {/* Render Description Genius input */}
            {toolId === 'description_genius' && (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-350 mb-1">Product Color:</label>
                    <input
                      type="text"
                      value={specColor}
                      onChange={(e) => setSpecColor(e.target.value)}
                      className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-350 mb-1">Material:</label>
                    <input
                      type="text"
                      value={specMaterial}
                      onChange={(e) => setSpecMaterial(e.target.value)}
                      className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-350 mb-1">Price Guide:</label>
                  <input
                    type="text"
                    value={specPrice}
                    onChange={(e) => setSpecPrice(e.target.value)}
                    className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
              </>
            )}

            {/* Render Copycat input */}
            {toolId === 'copycat' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-350 mb-1">Competitor / Static Copy Reference:</label>
                  <textarea
                    rows={2}
                    value={competitorCopy}
                    onChange={(e) => setCompetitorCopy(e.target.value)}
                    className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-350 mb-1">Target Tone of Voice:</label>
                  <select
                    value={brandTone}
                    onChange={(e) => setBrandTone(e.target.value)}
                    className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  >
                    <option value="Inspiring & Athletic">Inspiring & Athletic</option>
                    <option value="Premium & Editorial">Premium & Editorial</option>
                    <option value="Corporate & Clear">Corporate & Clear</option>
                    <option value="Casual & Friendly">Casual & Friendly</option>
                  </select>
                </div>
              </>
            )}

            {/* Render RSA Generator input */}
            {toolId === 'rsa_generator' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-350 mb-1">Target Search Keywords:</label>
                  <input
                    type="text"
                    value={rsaKeywords}
                    onChange={(e) => setRsaKeywords(e.target.value)}
                    className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 bg-amber-500/10 p-2.5 rounded border border-amber-500/30 text-[11px] text-amber-200">
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Current Ad Strength: <strong>{rsaStrength}</strong> (Missing assets)</span>
                </div>
              </>
            )}

            {/* Render Topic Mine input */}
            {toolId === 'topic_mine' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-350 mb-1">Active Trend Hashtag / Topic:</label>
                  <input
                    type="text"
                    value={trendTopic}
                    onChange={(e) => setTrendTopic(e.target.value)}
                    className="w-full text-xs p-2 bg-[#0D0D0E] border border-white/10 text-white rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Topic Mine scrapes hot trending hashtags, news cycles, and social media queries to suggest automated real-time responsive headlines.
                </p>
              </>
            )}

            {/* Other tools fallbacks */}
            {toolId !== 'giga' && toolId !== 'feedgen' && toolId !== 'description_genius' && toolId !== 'copycat' && toolId !== 'rsa_generator' && toolId !== 'topic_mine' && (
              <div className="p-4 bg-white/5 border border-white/5 text-slate-400 rounded text-center text-xs">
                Interactive Colab notebook simulation. Hit "Trigger Run" to compile template dataset.
              </div>
            )}
          </div>

          <button
            id={`trigger-btn-${toolId}`}
            onClick={runSimulation}
            disabled={loading}
            className="w-full mt-6 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 uppercase tracking-wider shadow-sm cursor-pointer"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Triggering Gemini Core API...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                Analyze & Run AI Solution
              </>
            )}
          </button>
        </div>

        {/* Output Panel */}
        <div className="bg-[#0D0D0E] rounded-lg p-4 text-white flex flex-col justify-between border border-white/10 font-mono text-xs overflow-hidden">
          <div className="flex-1">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                2. AI Output Results (Looker / Sheets format)
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
            </div>

            {loading && (
              <div className="h-48 flex flex-col items-center justify-center text-slate-400 gap-2">
                <RefreshCw className="w-6 h-6 animate-spin text-indigo-400" />
                <span className="animate-pulse">Retrieving Vertex parameters...</span>
              </div>
            )}

            {!loading && !completed && (
              <div className="h-48 flex flex-col items-center justify-center text-slate-400 text-center px-4 gap-1">
                <span className="text-xl">📊</span>
                <span>Ready to run simulation.</span>
                <span className="text-[10px] text-slate-500">Click the button on the left to invoke Google's Marketing solutions models.</span>
              </div>
            )}

            {!loading && completed && (
              <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                {/* GIGA output rendering */}
                {toolId === 'giga' && gigaOutput && (
                  <div className="space-y-3">
                    <div className="bg-indigo-950/40 border border-indigo-900/30 p-2.5 rounded text-indigo-200">
                      <span className="font-bold text-yellow-350">🔥 Detected YoY Trends:</span>
                      <ul className="mt-1 space-y-1 text-[11px]">
                        {gigaOutput.trends.map((t: any, i: number) => (
                          <li key={i} className="flex justify-between font-mono">
                            <span>↳ {t.query}</span>
                            <span className="text-emerald-400 font-bold">{t.growth} ({t.vol})</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-2 border border-white/10 bg-[#0A0A0B] rounded space-y-1.5 text-[11px]">
                      <span className="text-blue-400 font-bold">✨ Recommended Ad Group Blueprint:</span>
                      <div><strong className="text-slate-400">Campaign:</strong> {gigaOutput.campaigns[0].title}</div>
                      <div><strong className="text-slate-400">Broad Match:</strong> {gigaOutput.campaigns[0].keywords.join(', ')}</div>
                      <div><strong className="text-slate-400">Ad Headline:</strong> {gigaOutput.campaigns[0].headlines[0]}</div>
                      <div><strong className="text-slate-400">Ad Description:</strong> {gigaOutput.campaigns[0].desc}</div>
                    </div>
                  </div>
                )}

                {/* FeedGen output rendering */}
                {toolId === 'feedgen' && feedOutput && (
                  <div className="space-y-2 text-[11px]">
                    <div>
                      <span className="text-emerald-400 font-bold block mb-1">✓ TITLES RICHIFIED (QUERY-MATCHING BOOSTED):</span>
                      <div className="bg-[#0A0A0B] p-2 border border-white/10 rounded text-white font-mono">
                        {feedOutput.title}
                      </div>
                    </div>
                    <div>
                      <span className="text-emerald-400 font-bold block mb-1">✓ GENERATED PRODUCT DESCRIPTION:</span>
                      <div className="bg-[#0A0A0B] p-2 border border-white/10 rounded text-slate-300 leading-relaxed font-mono">
                        {feedOutput.desc}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className="bg-emerald-950/40 text-emerald-300 border border-emerald-800/30 px-2 py-0.5 rounded text-[10px]">
                        Color: {feedOutput.attrs.color}
                      </span>
                      <span className="bg-emerald-950/40 text-emerald-300 border border-emerald-800/30 px-2 py-0.5 rounded text-[10px]">
                        Size: {feedOutput.attrs.size}
                      </span>
                      <span className="bg-blue-950/40 text-blue-300 border border-blue-800/30 px-2 py-0.5 rounded text-[10px]">
                        GMC Sync: Success
                      </span>
                    </div>
                  </div>
                )}

                {/* Description Genius output rendering */}
                {toolId === 'description_genius' && descOutput && (
                  <div className="space-y-2 text-[11px]">
                    <span className="text-emerald-400 font-bold">✓ Structured HTML/Text Description:</span>
                    <div className="bg-[#0A0A0B] p-2.5 border border-white/10 rounded text-slate-200 leading-relaxed max-h-[180px] overflow-y-auto">
                      {descOutput}
                    </div>
                  </div>
                )}

                {/* Copycat output rendering */}
                {toolId === 'copycat' && copycatOutput.length > 0 && (
                  <div className="space-y-2 text-[11px]">
                    <span className="text-emerald-400 font-bold">✓ Replicated Brand Tone Copy Variations:</span>
                    <ul className="space-y-1.5">
                      {copycatOutput.map((val, idx) => (
                        <li key={idx} className="bg-[#0A0A0B] p-2 border border-white/10 rounded flex gap-2">
                          <span className="text-blue-400 font-bold">{idx + 1}.</span>
                          <span className="text-slate-200">{val}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* RSA Generator output rendering */}
                {toolId === 'rsa_generator' && rsaOutput && (
                  <div className="space-y-3 text-[11px]">
                    <div className="flex items-center gap-2 bg-emerald-950/45 border border-emerald-800/30 p-2 rounded text-emerald-200">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 animate-bounce" />
                      <span>Ad Strength Maximized to: <strong className="text-emerald-300 text-xs">EXCELLENT</strong></span>
                    </div>
                    <div>
                      <span className="text-blue-400 font-bold block mb-1">Generated Headlines (Up to 15):</span>
                      <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
                        {rsaOutput.headlines.map((hl: string, idx: number) => (
                          <div key={idx} className="p-1 bg-[#0A0A0B] border border-white/10 rounded text-slate-300">
                            ↳ {hl}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-blue-400 font-bold block mb-1">Generated Descriptions (Up to 4):</span>
                      <ul className="space-y-1 font-mono text-[10px]">
                        {rsaOutput.descriptions.map((desc: string, idx: number) => (
                          <li key={idx} className="p-1 bg-[#0A0A0B] border border-white/10 rounded text-slate-300">
                            ↳ {desc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Topic Mine output rendering */}
                {toolId === 'topic_mine' && topicOutput && (
                  <div className="space-y-2 text-[11px]">
                    <span className="text-emerald-400 font-bold">✓ Live Trend Spikes & Headlines:</span>
                    <div className="bg-[#0A0A0B] p-2 border border-white/10 rounded">
                      <strong className="text-yellow-400">Trigger Hashtag:</strong> {trendTopic}
                      <p className="mt-1 text-slate-300">{topicOutput.insights}</p>
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-blue-400 font-semibold text-[10px]">Suggested Headlines for DV360:</span>
                      {topicOutput.headlines.map((hl: string, idx: number) => (
                        <div key={idx} className="p-1.5 bg-[#0A0A0B] border border-white/10 rounded text-slate-300 text-[10px]">
                          ↳ {hl}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Colab default fallback output */}
                {toolId !== 'giga' && toolId !== 'feedgen' && toolId !== 'description_genius' && toolId !== 'copycat' && toolId !== 'rsa_generator' && toolId !== 'topic_mine' && (
                  <div className="space-y-2">
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      Colab Deployment Activated
                    </span>
                    <div className="p-2 border border-white/10 bg-[#0A0A0B] rounded text-slate-300 leading-relaxed font-mono">
                      Output script compiled. Connected successfully via Google Ads Developer Token. Custom asset groups created and populated in target Performance Max Campaign.
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="border-t border-white/10 pt-2.5 mt-4 text-[10px] text-slate-400 flex justify-between">
            <span>Server: Vertex-AI-Express</span>
            <span>Latency: 120ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
