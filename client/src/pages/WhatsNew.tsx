import { Fragment, useState, type ComponentType, type ReactNode } from "react";
import { useLanguage } from "@/_core/hooks/useLanguage";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Clock, Users, ExternalLink, Instagram, CalendarDays, ChevronDown } from "lucide-react";
import Navigation from "@/components/Navigation";
import { useSEO } from "@/_core/hooks/useSEO";

/** Bilingual string. Index with the current language code. */
type L = { en: string; ja: string };

/* ------------------------------------------------------------------ */
/* Reusable pieces shared by every monthly-meeting card                */
/* ------------------------------------------------------------------ */

/** Speaker profile box (grey card). Children hold the per-speaker content. */
function SpeakerBox({ heading, children }: { heading: L; children: ReactNode }) {
  const { language } = useLanguage();
  return (
    <div className="mb-8 p-6 bg-card border border-border rounded-lg">
      <h3 className="text-xl font-semibold text-foreground mb-4">{heading[language]}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

/** Bulleted list used by "Talk Themes" and "Event Highlights". */
function BulletList({ items }: { items: L[] }) {
  const { language } = useLanguage();
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="text-accent font-bold">•</span>
          <span className="text-foreground">{item[language]}</span>
        </li>
      ))}
    </ul>
  );
}

/** Date & time detail block (with clock icon). `note` renders an extra grey line. */
function DateTime({ date, time, note }: { date: L; time: L; note?: L }) {
  const { language } = useLanguage();
  return (
    <div className="flex gap-4">
      <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
      <div>
        <h4 className="font-semibold text-foreground mb-2">{language === "en" ? "Date & Time" : "日時"}</h4>
        <p className="text-muted-foreground text-sm">
          {date[language]}
          <br />
          <span className="text-foreground font-semibold">{time[language]}</span>
          {note && (
            <>
              <br />
              <span className="text-sm text-muted-foreground mt-1 block">{note[language]}</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

/** Venue detail block — identical for every meeting (same place + map link). */
function Venue() {
  const { language } = useLanguage();
  return (
    <div className="flex gap-4">
      <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
      <div>
        <h4 className="font-semibold text-foreground mb-2">{language === "en" ? "Venue" : "会場"}</h4>
        <p className="text-muted-foreground text-sm mb-2">Board game cafe bar Alternative</p>
        <a
          href="https://maps.app.goo.gl/kCQsZKJwU3udMgkVA"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-primary/80 text-sm font-semibold flex items-center gap-1 transition"
        >
          {language === "en" ? "View on Google Maps" : "Google Map で見る"}
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

/** Standard fee table (incl. networking reception) — shared by the 2nd & 3rd meetings. */
function FeeTable() {
  const { language } = useLanguage();
  const rows: { label: L; value: ReactNode }[] = [
    { label: { en: "Regular / Associate members", ja: "正会員・準会員" }, value: <span className="text-foreground">¥5,000</span> },
    { label: { en: "Student members", ja: "学生会員" }, value: <span className="text-primary">{language === "en" ? "Free" : "無料"}</span> },
    { label: { en: "Non-members (general)", ja: "非会員（一般）" }, value: <span className="text-foreground">¥8,000</span> },
    { label: { en: "Non-members (students)", ja: "非会員（学生）" }, value: <span className="text-foreground">¥5,000</span> },
  ];
  return (
    <div className="mb-8">
      <div className="flex gap-4">
        <Users className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
        <div className="flex-1">
          <h4 className="font-semibold text-foreground mb-2">
            {language === "en" ? "Fee (including Networking Reception)" : "参加費（懇親会込み）"}
          </h4>
          <div className="mb-3 text-sm text-muted-foreground">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-amber-300">
                  <th className="text-left py-1.5 pr-4 text-foreground font-semibold">{language === "en" ? "Category" : "区分"}</th>
                  <th className="text-right py-1.5 text-foreground font-semibold">{language === "en" ? "Fee" : "金額"}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className={i < rows.length - 1 ? "border-b border-amber-100" : undefined}>
                    <td className="py-1.5 pr-4">{row.label[language]}</td>
                    <td className="text-right py-1.5 font-semibold">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Peatix apply button. Turns into a disabled "受付終了" button once the event has passed. */
function ApplyButton({ href, label, past = false }: { href: string; label?: L; past?: boolean }) {
  const { language } = useLanguage();
  if (past) {
    return (
      <div className="mb-8">
        <Button size="lg" disabled className="w-full">
          {language === "en" ? "Registration Closed" : "受付終了"}
        </Button>
      </div>
    );
  }
  return (
    <div className="mb-8">
      <a href={href} target="_blank" rel="noopener noreferrer">
        <Button size="lg" className="w-full bg-primary hover:bg-primary/90">
          {label ? label[language] : language === "en" ? "Apply for Monthly Meeting (Peatix)" : "月例会に申し込む（Peatix）"}
        </Button>
      </a>
    </div>
  );
}

/** Talk themes for the November meeting (Hideo Kuwahara). */
const NOV_THEMES: L[] = [
  { en: "28 years since founding at 20 — reinventing the business from advertising to online printing", ja: "20歳で起業して28年 — 広告からネット印刷へ、事業をつくり替え続けてきた経営者の現在地" },
  { en: "Why do business owners become isolated? — and why it's even harder to speak openly in the regions", ja: "経営者はなぜ孤独になるのか — 地方ほど本音が言えない理由" },
  { en: 'People change because you "don\'t give advice" — what happens in an EO Forum', ja: "「アドバイスしない」から人が変わる — EO のフォーラムで起きていること" },
  { en: "What keeps growing entrepreneurs have in common — lessons from 1,000 founders", ja: "1,000人の起業家と向き合って見えた、伸び続ける経営者に共通すること" },
];

/** Who the November meeting is for. */
const NOV_AUDIENCE: L[] = [
  { en: "Anyone who wants fellow business owners they can talk to honestly", ja: "本音で相談できる経営者仲間がほしい方" },
  { en: "Owners carrying worries they can't share with staff or family", ja: "社員にも家族にも言えない悩みを、一人で抱えている経営者" },
  { en: "Those who want to take their company to the next stage but don't know where to start", ja: "会社を次のステージへ伸ばしたいが、何から変えればいいか迷っている方" },
  { en: "Anyone curious about what an EO / IB Forum is", ja: "EO・IB のフォーラムがどんなものか知りたい方" },
  { en: "Those considering joining KAIB", ja: "KAIB への入会を検討している方" },
  { en: "Business people and students thinking about starting a company", ja: "これから起業を考えているビジネスパーソン・学生" },
];

/** Timetable for the November meeting. */
const NOV_TIMETABLE: { time: string; item: L }[] = [
  { time: "19:00", item: { en: "Doors open", ja: "開場" } },
  { time: "19:15", item: { en: "Opening & introduction to KAIB", ja: "オープニング・KAIBのご紹介" } },
  { time: "19:20", item: { en: "Talk by Hideo Kuwahara", ja: "桑原英男氏 講演" } },
  { time: "20:00", item: { en: "Q&A", ja: "質疑応答" } },
  { time: "20:15", item: { en: "Networking reception", ja: "懇親会（自由交流）" } },
  { time: "21:45", item: { en: "Close", ja: "終了" } },
];

/** Talk themes for the October meeting (President Ono). */
const OCT_THEMES: L[] = [
  { en: "Career history so far", ja: "これまでの経歴" },
  { en: "Current challenges and opportunities in the agriculture industry", ja: "現在の農業産業の課題とチャレンジ" },
];

/** Talk themes for the 3rd (July) meeting. */
const JULY_THEMES: L[] = [
  { en: "Challenges and strategies for business succession — inheriting and evolving a founder's legacy", ja: "事業承継の難しさと克服方法 ― 創業者から受け継ぐ経営のバトン" },
  { en: "The journey and business model strengths of Yamato Manufacturing", ja: "株式会社大和製作所の歩みとビジネスモデルの強み" },
  { en: 'Why are Japanese "noodle machines" in demand worldwide?', ja: "なぜ日本の「製麺機」が世界で求められているのか？" },
  { en: "Barriers in global expansion and how to overcome them", ja: "グローバル展開における壁とその乗り越え方" },
  { en: "Synergy of hardware (machines) × software (noodle schools & management support)", ja: "ハード（機械）×ソフト（麺学校・経営支援）の相乗効果" },
  { en: "Future overseas strategy and the potential of Japanese manufacturing", ja: "今後の海外戦略と日本のモノづくりの可能性" },
];

/** Highlights for the 1st (April, ended) meeting. */
const APRIL_HIGHLIGHTS: L[] = [
  { en: "Unique career path: IPO experience and leading a listed company from Singapore", ja: "上場経験＆シンガポールからの上場企業経営！異色のキャリアから見えた世界と日本" },
  { en: 'Global perspective on "Japan\'s regions and Kagawa\'s current state and potential"', ja: "グローバル視点から紐解く「日本の地方と香川の現状と可能性」" },
  { en: 'Future challenges: "My next steps and direction"', ja: "これからの挑戦「今後の自分の身の振り方」" },
];

/* ------------------------------------------------------------------ */
/* Event details (shown when a schedule entry is expanded)             */
/* ------------------------------------------------------------------ */

type DetailsProps = { past: boolean };

function AprilDetails() {
  const { language } = useLanguage();
  return (
    <>
      {/* Event Introduction */}
      <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200 [&>p]:leading-8">
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en"
            ? "Hello everyone! Kagawa Innovation Base (KAIB) is now in full operation!"
            : "皆様、こんにちは。Kagawa Innovation Base（KAIB）の活動がいよいよ本格始動いたします！"}
        </p>
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en"
            ? "We are pleased to announce the first monthly meeting on April 3rd at Board game cafe bar Alternative."
            : "記念すべき「第1回 月例会」を、4月3日に『Board game cafe bar Alternative』にて開催する運びとなりました。"}
        </p>
        <p className="text-foreground leading-relaxed">
          {language === "en"
            ? "The main content is a special speech by KAIB Chairman Shinichi Hosokawa on the theme: "
            : "メインコンテンツは、KAIB会長・細川による特別スピーチです。テーマは"}
          <span className="font-semibold text-primary">
            {language === "en" ? '"My Thoughts on Kagawa and Kagawa\'s Potential"' : "『香川にかける思いと、香川の可能性』"}
          </span>
          {language === "en" ? "." : "です。"}
        </p>
      </div>

      {/* Speaker Profile */}
      <SpeakerBox heading={{ en: "Speaker Profile", ja: "登壇者プロフィール" }}>
        <p className="font-semibold text-primary">{language === "en" ? "Shinichi Hosokawa" : "細川慎一"}</p>
        <p className="text-sm text-muted-foreground font-semibold">
          {language === "en"
            ? "KAIB Chairman\nDirector & Founder, GMO z.com research pte. ltd\nRepresentative Director, HOSOKAWA Co., Ltd. / Director, HOSOKAWA, pte. ltd."
            : "Kagawa Innovation Base（KAIB）会長\nGMO z.com research pte. ltd Director & Founder\n株式会社HOSOKAWA 代表取締役 / HOSOKAWA, pte. ltd. Director"}
        </p>
        <p className="text-foreground leading-relaxed text-sm">
          {language === "en"
            ? "Born in Kotohira Town, Kagawa Prefecture. After graduating from university, he began his career as a diplomat at the Japanese Embassy in Ethiopia. He later earned an MBA from Thunderbird School of Global Management. For 30 years, he has been at the forefront of international business, visiting over 50 countries. After successfully leading a company to IPO in growth markets, he now serves as the CEO of a listed company while based in Singapore."
            : "香川県琴平町出身。大学卒業後に在エチオピア日本大使館で外交官としてのキャリアをスタートして以来、サンダーバード国際経営大学院にてMBAを取得。30年にわたり海外ビジネスの最前線で活躍し、これまでの訪問国は50カ国以上にのぼる。グロース市場での企業上場（IPO）を実現させたのち、シンガポール在住のまま上場企業の経営トップを務めるという稀有な実績を持つ。"}
        </p>
        <p className="text-foreground leading-relaxed text-sm">
          {language === "en"
            ? "Currently holding a top talent work visa in Singapore, he serves in key positions including Representative of ESOMAR (European Association for Opinion and Marketing Research) Japan, and Chair of APRC (Asia-Pacific Research Committee). Leveraging his global insights, networks, and proven business acumen, he is now embarking on a new challenge to foster innovation in Kagawa."
            : "現在はシンガポールにてトップタレント向け就労ビザを保有して活動する傍ら、ESOMAR（欧州世論・市場調査協会）日本代表、APRC（アジア太平洋リサーチ委員会）会長などの要職を務める。グローバルな知見とネットワーク、そして経営者としての確かな手腕を活かし、香川のイノベーション創出に向けた新たな挑戦を始動。"}
        </p>
      </SpeakerBox>

      {/* Why Attend */}
      <div className="mb-8 p-6 bg-accent/5 rounded-lg border border-accent/20">
        <h3 className="text-lg font-semibold text-foreground mb-4">{language === "en" ? "Event Highlights" : "このイベントの見どころ"}</h3>
        <BulletList items={APRIL_HIGHLIGHTS} />
      </div>

      {/* Event Details */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <DateTime
          date={{ en: "Friday, April 3, 2026", ja: "4月3日（金）" }}
          time={{ en: "7:00 PM - (Reception: 6:30 PM)", ja: "19:00～（受付18:30開始）" }}
          note={{ en: "※Networking reception to follow", ja: "※その後懇親会あり" }}
        />
        <Venue />
        <div className="flex gap-4">
          <Users className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-foreground mb-2">{language === "en" ? "Participation Fee" : "参加費"}</h4>
            <p className="text-muted-foreground text-sm">
              <span className="text-primary font-semibold">{language === "en" ? "Free" : "無料"}</span>
            </p>
            <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-md">
              <p className="text-sm text-foreground font-semibold mb-1">
                {language === "en" ? "Networking Reception (After-party)" : "２次会（懇親会）"}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === "en" ? "Adults: ¥5,500 / High school students and under: Free" : "大人1名 ¥5,500 ／ 高校生以下 無料"}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {language === "en" ? "Advance payment is required." : "事前決済をお願いしております。"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {language === "en" ? "If you need a separate receipt, please contact us." : "※別途領収書が必要な場合は、大変お手数ですがご連絡ください。"}
              </p>
              <p className="text-sm text-muted-foreground font-semibold mt-2">{language === "en" ? "Payment closed" : "受付終了"}</p>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <ExternalLink className="w-6 h-6 text-muted-foreground flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-foreground mb-2">{language === "en" ? "Registration" : "お申し込み"}</h4>
            <p className="text-muted-foreground text-sm font-semibold">{language === "en" ? "Registration closed" : "受付終了"}</p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="p-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/20">
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en"
            ? "For those who want to create Kagawa's future together, touch global perspectives and real business management, and take new steps in the region, this will be a time full of insights and inspiration."
            : "香川の未来を共に創りたい方、グローバルな視点や経営のリアルに触れてみたい方、地域での新たな一歩を踏み出したい方にとって、多くの気づきと刺激に満ちた時間になるはずです。"}
        </p>
        <p className="text-foreground font-semibold">
          {language === "en"
            ? "Why not join us at this gathering where new connections and passion for Kagawa's future intersect?"
            : "新しい出会いと、香川の未来への熱気が交差する場へ、ぜひ足を運んでみませんか？"}
        </p>
        <p className="text-foreground mt-4">
          {language === "en" ? "We look forward to your participation!" : "皆様のご参加を心よりお待ちしております！"}
        </p>
      </div>

      {/* Registration Closed */}
      <div className="mt-8">
        <Button size="lg" disabled className="w-full">
          {language === "en" ? "Registration Closed" : "受付終了"}
        </Button>
      </div>
    </>
  );
}

function JuneDetails({ past }: DetailsProps) {
  const { language } = useLanguage();
  return (
    <>
      {/* Event Introduction */}
      <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200 [&>p]:leading-8">
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en" ? "The KAIB 2nd Monthly Meeting will be held on June 5th!" : "KAIB第2回月例会を6月5日に開催いたします！"}
        </p>
        <p className="text-foreground leading-relaxed">
          {language === "en" ? "We are honored to welcome Mr. Takeshi Izuka as our guest speaker. The theme is " : "今回は特別講師として猪塚武氏をお迎えし、テーマは"}
          <span className="font-semibold text-primary">
            {language === "en" ? '"The Reality of Cutting-Edge AI-Driven Management"' : "『最先端のAI駆動経営の実際』"}
          </span>
          {language === "en"
            ? ". He will share concrete examples of future management methods utilizing AI."
            : "です。AIを活用した将来の具体的な経営方法の実際を具体的に紹介していただきます。"}
        </p>
      </div>

      {/* Speaker Profile */}
      <SpeakerBox heading={{ en: "Speaker Profile", ja: "講師プロフィール" }}>
        <div className="flex items-center gap-2">
          <p className="font-semibold text-primary text-lg">{language === "en" ? "Takeshi Izuka" : "猪塚武"}</p>
          <a
            href="https://izuka.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 text-sm flex items-center gap-1 transition"
          >
            {language === "en" ? "Website" : "Webサイト"}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <p className="text-sm text-muted-foreground font-semibold">
          {language === "en" ? "KAIB Co-President / Serial Entrepreneur" : "KAIB共同代表理事 / シリアルアントレプレナー"}
        </p>
        <p className="text-foreground leading-relaxed text-sm">
          {language === "en"
            ? "After majoring in physics at graduate school, he ventured into politics and then founded businesses in Japan, Singapore, and Cambodia. He founded Digital Forest Inc. (Visionalist), which was acquired by NTT Communications. He also established a university in Cambodia and operates the Sanuki Peer Learning Hub in Kagawa Prefecture. A serial entrepreneur with a unique career spanning global business, education, and technology."
            : "大学院で物理を専攻した後、政治家に挑戦。その後、日本・シンガポール・カンボジアで起業。アクセス解析ツール「Visionalist」を提供するデジタルフォレスト社を創業し、NTTコミュニケーションズに事業売却。カンボジアでは大学を設立し、香川県では「さぬきピアラーニングハブ」を運営。グローバルビジネス・教育・テクノロジーを横断する異色の経歴を持つシリアルアントレプレナー。"}
        </p>
      </SpeakerBox>

      {/* Event Details */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <DateTime date={{ en: "Friday, June 5, 2026", ja: "6月5日（金）" }} time={{ en: "7:00 PM -", ja: "19:00～" }} />
        <Venue />
      </div>

      <FeeTable />
      <ApplyButton href="https://kaib20260605.peatix.com/" past={past} />
    </>
  );
}

function JulyDetails({ past }: DetailsProps) {
  const { language } = useLanguage();
  return (
    <>
      {/* Title */}
      <div className="mb-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <p className="text-lg font-bold text-primary leading-relaxed">
          {language === "en"
            ? "Global Business Expansion by Japan's Top Noodle Machine Manufacturer (tentative)"
            : "国内TOP製麺機メーカーのグローバルビジネス展開について（仮）"}
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          {language === "en"
            ? "— Featuring Masaaki Fujii, President & CEO, Yamato Manufacturing Co., Ltd."
            : "〜株式会社大和製作所 代表取締役社長 藤井正章氏 登壇〜"}
        </p>
      </div>

      {/* Lead Text */}
      <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200 [&>p]:leading-8">
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en"
            ? 'We are excited to welcome Mr. Masaaki Fujii, President & CEO of Yamato Manufacturing Co., Ltd., the top domestic manufacturer of compact noodle machines, spreading Japan\'s "noodle culture" to the world.'
            : "今回は、小型製麺機で国内トップシェアを誇り、世界中へ日本の「麺文化」を発信し続ける株式会社大和製作所 代表取締役社長の藤井 正章さまをゲストにお招きします。"}
        </p>
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en"
            ? 'The company goes beyond being a machine manufacturer — operating "noodle schools," providing startup support, and sharing restaurant management know-how, scientifically approaching the noodle business from both hardware and software perspectives to support the success of ramen and udon restaurants worldwide.'
            : "同社は機械メーカーにとどまらず、「麺学校」の運営や開業支援、店舗経営のノウハウ提供など、ハードとソフトの両面から麺ビジネスを科学し、世界中のラーメン・うどん店の成功を支えています。"}
        </p>
        <p className="text-foreground leading-relaxed">
          {language === "en"
            ? "In this session, Mr. Fujii will share how they have pioneered overseas markets with overwhelming product strength and a unique business model, the strategies and challenges behind the scenes, and future prospects. Don't miss this rare opportunity to hear from a top leader who continues to challenge on the world stage!"
            : "本セッションでは、圧倒的な製品力と独自のビジネスモデルでいかにして海外市場を開拓してきたのか、その裏側にある戦略や苦労、そして今後の展望についてたっぷりとお話しいただきます。世界を舞台に挑戦し続けるトップリーダーの生の声を聞ける貴重な機会です。ぜひ奮ってご参加ください！"}
        </p>
      </div>

      {/* Talk Themes */}
      <div className="mb-8 p-6 bg-accent/5 rounded-lg border border-accent/20">
        <h3 className="text-lg font-semibold text-foreground mb-4">{language === "en" ? "Talk Themes (planned)" : "トークテーマ（予定）"}</h3>
        <BulletList items={JULY_THEMES} />
        <p className="text-xs text-muted-foreground mt-4">
          {language === "en" ? "※ Content may be subject to partial changes." : "※内容は一部変更となる場合がございます。"}
        </p>
      </div>

      {/* Speaker Profile */}
      <SpeakerBox heading={{ en: "Speaker Profile", ja: "講師プロフィール" }}>
        <p className="font-semibold text-primary text-lg">{language === "en" ? "Masaaki Fujii" : "藤井 正章（ふじい まさあき）"}</p>
        <p className="text-sm text-muted-foreground font-semibold">
          {language === "en" ? "President & CEO, Yamato Manufacturing Co., Ltd." : "株式会社大和製作所 代表取締役社長"}
        </p>
        <p className="text-foreground leading-relaxed text-sm">
          {language === "en"
            ? 'In April 2025, he succeeded founder Kaoru Fujii as President & CEO of Yamato Manufacturing Co., Ltd. Headquartered in Kagawa Prefecture, the company holds the top domestic market share in compact noodle machines for udon, soba, and ramen. Going beyond a conventional machine manufacturer, the company operates its own "Udon School," "Ramen School," and "Soba School." In addition to hardware (noodle machines), it provides comprehensive support for noodle restaurant success through proprietary "Digital Cooking" techniques, restaurant management know-how, and total startup consulting.'
            : "2025年4月、創業者である前社長の藤井薫氏の後を継ぎ、株式会社大和製作所の代表取締役社長に就任。同社は香川県に本社を構え、うどん・そば・ラーメン用小型製麺機において業界トップシェアを誇る。単なる機械メーカーの枠を超え、自社で「うどん学校」「ラーメン学校」「そば学校」を運営。ハード（製麺機）の提供だけでなく、独自の「デジタルクッキング法」による製麺技術の指導、店舗経営ノウハウ、新規開業のトータルプロデュースなど、ソフト面も併せ持った麺専門店繁盛支援を展開している。"}
        </p>
        <p className="text-foreground leading-relaxed text-sm">
          {language === "en"
            ? 'Since becoming president, he has inherited a solid domestic business foundation while driving the expansion of overseas operations against the backdrop of the global Japanese food boom. Armed with Japan\'s proud "noodle culture" and "manufacturing excellence," he leads the company\'s global business expansion at the forefront.'
            : "藤井氏は代表就任以降、国内の盤石な事業基盤を引き継ぐとともに、世界的な日本食ブームを背景とした海外拠点の拡充を推進。日本が誇る「麺文化」と「モノづくり」を武器に、同社のグローバルビジネス展開の最前線を牽引している。"}
        </p>
      </SpeakerBox>

      {/* Event Details */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <DateTime date={{ en: "Friday, July 3, 2026", ja: "7月3日（金）" }} time={{ en: "7:00 PM -", ja: "19:00～" }} />
        <Venue />
      </div>

      <FeeTable />
      <ApplyButton href="https://kaib0703.peatix.com/" past={past} />
    </>
  );
}

function SetouchiDetails({ past }: DetailsProps) {
  const { language } = useLanguage();
  return (
    <>
      <div className="mb-8 p-6 bg-accent/5 rounded-lg border border-accent/20">
        <p className="text-foreground leading-relaxed font-semibold">
          {language === "en"
            ? "A joint event co-hosted by the Setouchi-area Innovation Bases (IB) and EO SETOUCHI."
            : "瀬戸内エリアのイノベーションベース（IB）と EO SETOUCHI の共同開催イベントです。"}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <DateTime date={{ en: "Friday, August 21, 2026", ja: "8月21日（金）" }} time={{ en: "1:00 PM - 8:00 PM", ja: "13:00〜20:00" }} />
        <div className="flex gap-4">
          <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-foreground mb-2">{language === "en" ? "Venue" : "会場"}</h4>
            <p className="text-muted-foreground text-sm">{language === "en" ? "Tokushima City" : "徳島市"}</p>
          </div>
        </div>
      </div>
      <ApplyButton
        href="https://setouchisummit20260821tokushima.peatix.com/"
        label={{ en: "Event Details & Registration (Peatix)", ja: "イベント詳細・お申し込み（Peatix）" }}
        past={past}
      />
    </>
  );
}

function NovDetails({ past }: DetailsProps) {
  const { language } = useLanguage();
  return (
    <>
      <div className="mb-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <p className="text-lg font-bold text-primary leading-relaxed">
          {language === "en"
            ? "\u201cSales, people, family. Do you have someone you can talk to honestly?\u201d"
            : "「売上のこと、人のこと、家族のこと。本音で相談できる相手、いますか？」"}
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          {language === "en" ? "— Featuring Hideo Kuwahara, President & CEO, VISIA Inc." : "〜 株式会社ビジア 代表取締役 桑原英男 様 登壇 〜"}
        </p>
        <a
          href="https://visia.asia/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-primary hover:text-primary/80 hover:underline inline-flex items-center gap-1 mt-1 transition"
        >
          {language === "en" ? "VISIA Inc." : "株式会社ビジア"}
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200 [&>p]:leading-8">
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en"
            ? "In a nationwide survey of business owners, about one in four said they have no one they can talk to honestly (EO Tokyo Central). It's even harder in the regions, where clients and competitors are all connected — so many owners carry their worries and make their decisions alone."
            : "全国の経営者を対象にした調査では、約4人に1人が「本音で相談できる相手がいない」と回答（EO Tokyo Central調べ）。取引先も同業者もどこかでつながっている地方ではなおさらで、悩みも決断も一人で抱える経営者は少なくありません。"}
        </p>
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en"
            ? 'EO (Entrepreneurs\' Organization), with over 17,000 entrepreneurs in about 70 countries, answers this with the "Forum": a small, fixed group that meets monthly under strict confidentiality to share what is really happening in work and life. The one rule — "don\'t give advice, share your own experience" — changes how owners decide and act.'
            : "世界約70カ国・1万7千人以上の起業家が参加する EO（Entrepreneurs' Organization）には、この孤独に向き合う仕組み「フォーラム」があります。少人数の固定メンバーが毎月集まり、守秘義務のもとで仕事と人生の本音を共有する場。ルールは「アドバイスをしない。自分の経験を話す」——それだけで、経営者の判断と行動が変わっていきます。"}
        </p>
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en"
            ? 'Our guest, Hideo Kuwahara, is an EO-certified Forum Trainer and, since 2021, Japan\'s only Master Trainer, training the trainers themselves. He founded his company at 20 and has kept reinventing it for 28 years. He also co-developed "IBF", the Forum used by Innovation Bases across Japan — including KAIB\'s own.'
            : "ゲストは、EO 公認フォーラムトレーナーであり、2021年から日本でただ一人のマスタートレーナーとしてトレーナー育成も担う、株式会社ビジア 代表取締役の桑原英男さん。20歳で起業し、28年にわたり事業をつくり替えながら経営を続ける現役経営者です。全国の IB で使われているフォーラム「IBF」の共同開発者でもあり、KAIB のフォーラムもこの仕組みの上に立っています。"}
        </p>
        <p className="text-foreground leading-relaxed">
          {language === "en"
            ? 'Drawing on more than 1,000 entrepreneurs he works with each year, he will talk about why owners become isolated, what changes when you have peers you can be honest with, and how to build that place in the regions. This is the evening that answers "What does KAIB actually do?" — members, please bring a fellow business owner along.'
            : "年間のべ1,000人以上の起業家と向き合ってきた桑原さんに、経営者がなぜ孤独になるのか、本音を話せる仲間がいると何が変わるのか、そして地方でその場をどうつくるのかを、実体験を交えてお話しいただきます。「KAIB って何をしているの？」の答えが、この一晩でわかる回です。会員の方は、ぜひ気になる経営者仲間を誘ってお越しください。"}
        </p>
      </div>

      <div className="mb-8 p-6 bg-accent/5 rounded-lg border border-accent/20">
        <h3 className="text-lg font-semibold text-foreground mb-4">{language === "en" ? "Talk Themes (planned)" : "当日のトークテーマ（予定）"}</h3>
        <BulletList items={NOV_THEMES} />
      </div>

      <div className="mb-8 p-6 bg-card rounded-lg border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">{language === "en" ? "Recommended for" : "こんな方におすすめ"}</h3>
        <BulletList items={NOV_AUDIENCE} />
      </div>

      <div className="mb-8 p-6 bg-card rounded-lg border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">{language === "en" ? "Timetable" : "タイムテーブル"}</h3>
        <dl className="divide-y divide-border text-sm">
          {NOV_TIMETABLE.map((row) => (
            <div key={row.time} className="flex gap-4 py-2">
              <dt className="w-14 flex-shrink-0 font-semibold text-primary tabular-nums">{row.time}</dt>
              <dd className="text-foreground">{row.item[language]}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <DateTime date={{ en: "Friday, November 27, 2026", ja: "11月27日（金）" }} time={{ en: "Doors open 7:00 PM", ja: "19:00 開場" }} />
        <Venue />
      </div>

      <FeeTable />
      <ApplyButton href="https://kaib1127.peatix.com/" past={past} />
    </>
  );
}

function DecJointDetails({ past }: DetailsProps) {
  const { language } = useLanguage();
  return (
    <>
      <a href="/images/2026-12-18-joint-meeting.jpg" target="_blank" rel="noopener noreferrer" className="mb-6 block">
        <img
          src="/images/2026-12-18-joint-meeting.jpg"
          alt={language === "en" ? "EOS × KAIB December joint meeting flyer — Yusaku Nakano" : "EOS × KAIB 12月合同月例会 告知画像（中野優作氏 特別講演）"}
          className="w-full rounded-lg border border-border"
          loading="lazy"
        />
      </a>

      <div className="mb-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <p className="text-lg font-bold text-primary leading-relaxed">
          {language === "en" ? "Encounters and challenges that change the future of business." : "経営の未来を変える、出会いと挑戦。"}
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          {language === "en" ? "— Special lecture by Yusaku Nakano, President & CEO, BUDDICA Inc." : "〜 特別講演：株式会社BUDDICA 代表取締役社長（CEO）中野 優作 氏 〜"}
        </p>
      </div>

      <SpeakerBox heading={{ en: "Speaker Profile", ja: "講師プロフィール" }}>
        <p className="font-semibold text-primary text-lg">{language === "en" ? "Yusaku Nakano" : "中野 優作（なかの ゆうさく）"}</p>
        <p className="text-sm text-muted-foreground font-semibold">{language === "en" ? "President & CEO, BUDDICA Inc." : "株式会社BUDDICA 代表取締役社長（CEO）"}</p>
        <p className="text-foreground leading-relaxed text-sm">
          {language === "en"
            ? "Born in 1982 in Sanuki City, Kagawa. After serving as store manager, headquarters executive and subsidiary president at a major used-car retailer, he founded BUDDICA in June 2017. In fiscal 2021 the company became No. 1 in used-car sales volume in Shikoku and also ranked No. 1 nationwide in units sold on the largest dealer-to-dealer sales site. In September 2023 he established BUDDICA・DIRECT Inc., which sells used cars online."
            : "1982年、香川県さぬき市生まれ。中古車販売大手で店長、本部幹部、子会社社長を歴任したのち、2017年6月にBUDDICAを創業。2021年度には四国の中古車販売台数でNo.1となり、最大手業販サイトでも販売台数日本一の実績を築く。2023年9月には、中古車のインターネット販売を手がけるBUDDICA・DIRECT株式会社を設立した。"}
        </p>
        <p className="text-foreground leading-relaxed text-sm">
          {language === "en"
            ? 'Under the concept "CAR and LIFE.", he is expanding the business from cars into everyday life. He runs "The Neutral", a non-fiction style management school with over 500 members, sharing his management know-how with entrepreneurs and executives. His YouTube channel "中野優作 / CAR and LIFE." has over 500,000 subscribers. His books include "成長以外、全て死" (Gentosha).'
            : "現在は「CAR and LIFE.」をコンセプトに、クルマを起点として暮らしの領域へと事業を広げている。会員数500名超のノンフィクション型経営塾「The Neutral」を主宰し、自らの経営ノウハウを起業家・経営者と共有。YouTubeチャンネル「中野優作 / CAR and LIFE.」の登録者数は50万人超で、中古車業界やクルマ選びに関する情報を発信している。著書に『成長以外、全て死』（幻冬舎）ほか。"}
        </p>
      </SpeakerBox>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <DateTime
          date={{ en: "Friday, December 18, 2026", ja: "12月18日（金）" }}
          time={{ en: "6:00 PM – 7:50 PM (joint meeting)", ja: "18:00–19:50（合同例会）" }}
          note={{ en: "Capacity: 500｜Registration deadline: Fri, Dec 11", ja: "定員500名｜申込締切 12月11日（金）" }}
        />
        <div className="flex gap-4">
          <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-foreground mb-2">{language === "en" ? "Venue" : "会場"}</h4>
            <p className="text-muted-foreground text-sm">{language === "en" ? "Rexxam Hall, Small Hall (Takamatsu, Kagawa)" : "レクザムホール 小ホール（香川県高松市）"}</p>
          </div>
        </div>
      </div>

      <ApplyButton
        href="https://peatix.com/event/5240906"
        label={{ en: "Register (Peatix)", ja: "お申し込み（Peatix）" }}
        past={past}
      />
    </>
  );
}

function OnoDetails({ past }: DetailsProps) {
  const { language } = useLanguage();
  return (
    <>
      <div className="mb-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <p className="text-lg font-bold text-primary leading-relaxed">
          {language === "en" ? "— Featuring Hiroki Ono, President & CEO" : "〜 代表取締役社長 尾野弘季 登壇 〜"}
        </p>
        <a
          href="https://ono-farm.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-primary hover:text-primary/80 hover:underline inline-flex items-center gap-1 mt-1 transition"
        >
          {language === "en" ? "Ono Farm Co., Ltd." : "株式会社 尾野農園"}
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200 [&>p]:leading-8">
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en"
            ? 'From system engineer to farmer — Hiroki Ono, President & CEO of Ono Farm Co., Ltd., made a U-turn back to his hometown in Kagawa and now takes on the challenge of "bringing IT to agriculture" with an engineer\'s mindset.'
            : "元システムエンジニアから一転、香川にUターンして就農——株式会社尾野農園 代表取締役社長の尾野弘季さんは、エンジニアならではの発想で「農業のIT化」に挑み続けるユニークな経営者です。"}
        </p>
        <p className="text-foreground leading-relaxed mb-4">
          {language === "en"
            ? "By combining weather data with past work records to optimize the next day's field plans, he has achieved a stable supply of open-field vegetables (green onions, sweet corn, broccoli and more) that were once heavily dependent on the weather — rewriting the conventional wisdom of farming with technology."
            : "気象データと過去の作業実績を組み合わせて翌日の作業計画を最適化し、天候に左右されやすい露地野菜（青ネギ・スイートコーン・ブロッコリーなど）の安定供給を実現。テクノロジーで農業の常識を塗り替えてきた、注目の経営者です。"}
        </p>
        <p className="text-foreground leading-relaxed">
          {language === "en"
            ? "In this session, he will share his unique journey, the real challenges facing Japanese agriculture — labor shortages, climate change and more — and the future he envisions beyond them. A talk packed with hints for the next generation of primary industry, seen through the rare lens of an engineer-turned-farmer. Don't miss it!"
            : "本セッションでは、その歩みと、人手不足や気候変動など日本の農業が直面するリアルな課題、そしてその先に描く未来についてたっぷりと語っていただきます。エンジニア×農業という異色のキャリアから見える、これからの一次産業のヒントが満載です。ぜひご参加ください！"}
        </p>
      </div>

      <div className="mb-8 p-6 bg-accent/5 rounded-lg border border-accent/20">
        <h3 className="text-lg font-semibold text-foreground mb-4">{language === "en" ? "Talk Themes" : "トークテーマ"}</h3>
        <BulletList items={OCT_THEMES} />
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <DateTime date={{ en: "Tuesday, October 13, 2026", ja: "10月13日（火）" }} time={{ en: "7:00 PM -", ja: "19:00～" }} />
        <Venue />
      </div>

      <FeeTable />
      <ApplyButton href="https://kaib1013.peatix.com/" past={past} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Annual schedule                                                     */
/* ------------------------------------------------------------------ */

/** Speaker shown on a schedule row. `title` is the company / position line. */
/** A company name inside a speaker's title line and its website. `match` lists the name as written in each language. */
type CompanyLink = { match: string[]; href: string };
/**
 * `links` turns each company name in `title` into its own link.
 * `href` (used when there is no company to link) links the whole title line instead.
 */
type Speaker = { name: L; title: L; href?: string; links?: CompanyLink[] };

type ScheduleItem = {
  id: string;
  /** Last day of the event (YYYY-MM-DD). Drives the past / upcoming status. */
  end: string;
  /** Badge top line, e.g. "11月" / "NOV". */
  month: L;
  /** Badge day number (language-neutral), e.g. "27" or "8–9". */
  day: string;
  /** Badge bottom line, e.g. "金" / "Fri". */
  weekday: L;
  title: L;
  subtitle?: L;
  speaker?: Speaker;
  /** External event page. */
  href?: string;
  /** An additional speaker line, e.g. a special guest still to be announced. */
  guest?: L;
  /** Google Maps link for the venue. */
  map?: string;
  /** Registration page (Peatix). Hidden once the event has passed. */
  register?: string;
  /** Full event details, opened in place from the schedule row. */
  Details?: ComponentType<DetailsProps>;
  type: "monthly" | "special";
};

// Chronological (oldest first); a year heading is shown whenever the year changes. The first upcoming entry with details opens automatically.
const SCHEDULE: ScheduleItem[] = [
  {
    id: "2026-04-03",
    end: "2026-04-03",
    month: { en: "APR", ja: "4月" },
    day: "3",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "1st Monthly Meeting", ja: "第1回 月例会" },
    speaker: {
      name: { en: "Shinichi Hosokawa", ja: "細川慎一" },
      title: { en: "KAIB Chairman", ja: "KAIB会長" },
    },
    Details: AprilDetails,
    type: "monthly",
  },
  {
    id: "2026-06-05",
    end: "2026-06-05",
    month: { en: "JUN", ja: "6月" },
    day: "5",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "2nd Monthly Meeting", ja: "第2回 月例会" },
    speaker: {
      name: { en: "Takeshi Izuka", ja: "猪塚武" },
      title: { en: "KAIB Co-President / Serial Entrepreneur", ja: "KAIB共同代表理事 / シリアルアントレプレナー" },
      href: "https://izuka.net/",
    },
    Details: JuneDetails,
    type: "monthly",
  },
  {
    id: "2026-07-03",
    end: "2026-07-03",
    month: { en: "JUL", ja: "7月" },
    day: "3",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "3rd Monthly Meeting", ja: "第3回 月例会" },
    speaker: {
      name: { en: "Masaaki Fujii", ja: "藤井正章 様" },
      title: { en: "President & CEO, Yamato Manufacturing Co., Ltd.", ja: "株式会社大和製作所 代表取締役社長" },
      links: [
        { match: ["株式会社大和製作所", "Yamato Manufacturing Co., Ltd."], href: "https://www.yamatomfg.com/" },
      ],
    },
    Details: JulyDetails,
    type: "monthly",
  },
  {
    id: "2026-08-21",
    end: "2026-08-21",
    month: { en: "AUG", ja: "8月" },
    day: "21",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Setouchi Summit", ja: "Setouchi Summit" },
    subtitle: {
      en: "Joint event of Chushikoku IBs & EO Setouchi — Tokushima City, 1:00 PM – 8:00 PM",
      ja: "中四国のIBとEO Setouchiの合同イベント｜徳島市｜13:00〜20:00",
    },
    href: "https://setouchisummit20260821tokushima.peatix.com/",
    Details: SetouchiDetails,
    type: "special",
  },
  {
    id: "2026-09-06",
    end: "2026-09-06",
    month: { en: "SEP", ja: "9月" },
    day: "6",
    weekday: { en: "Sun", ja: "日" },
    title: { en: "Expanded Monthly Meeting", ja: "拡大版月例会" },
    subtitle: { en: '"Co-hosted with Kagawa Startup Festa 2026"', ja: "「香川スタートアップフェスタ２０２６と共催」" },
    href: "https://startupfesta.pref.kagawa.lg.jp/",
    type: "special",
  },
  {
    id: "2026-10-08",
    end: "2026-10-09",
    month: { en: "OCT", ja: "10月" },
    day: "8–9",
    weekday: { en: "Thu–Fri", ja: "木・金" },
    title: { en: "LEC Yamanashi", ja: "LEC山梨" },
    href: "https://www.yamanashi-lec.com/",
    type: "special",
  },
  {
    id: "2026-10-13",
    end: "2026-10-13",
    month: { en: "OCT", ja: "10月" },
    day: "13",
    weekday: { en: "Tue", ja: "火" },
    title: { en: "Monthly Meeting", ja: "月例会" },
    speaker: {
      name: { en: "Hiroki Ono", ja: "尾野弘季 様" },
      title: { en: "President & CEO, Ono Farm Co., Ltd.", ja: "株式会社尾野農園 代表取締役社長" },
      links: [
        { match: ["株式会社尾野農園", "Ono Farm Co., Ltd."], href: "https://ono-farm.com/" },
      ],
    },
    Details: OnoDetails,
    type: "monthly",
  },
  {
    id: "2026-11-27",
    end: "2026-11-27",
    month: { en: "NOV", ja: "11月" },
    day: "27",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Monthly Meeting", ja: "月例会" },
    subtitle: { en: "From 7:00 PM", ja: "19:00〜" },
    speaker: {
      name: { en: "Hideo Kuwahara", ja: "桑原英男 様" },
      title: { en: "President & CEO, VISIA Inc. / 4th President, EO Tokyo West", ja: "株式会社ビジア 代表取締役／EO Tokyo West 第4期会長" },
      links: [
        { match: ["株式会社ビジア", "VISIA Inc."], href: "https://visia.asia/" },
      ],
    },
    register: "https://kaib1127.peatix.com/",
    Details: NovDetails,
    type: "monthly",
  },
  {
    id: "2026-12-18",
    end: "2026-12-18",
    month: { en: "DEC", ja: "12月" },
    day: "18",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Setouchi EO Joint IB Monthly Meeting", ja: "瀬戸内EO合同IB月例会" },
    subtitle: {
      en: "6:00–7:50 PM｜Rexxam Hall, Small Hall (Takamatsu)｜Capacity 500｜Apply by Dec 11",
      ja: "18:00–19:50｜レクザムホール 小ホール（高松市）｜定員500名｜申込締切 12/11（金）",
    },
    speaker: {
      name: { en: "Yusaku Nakano", ja: "中野 優作 氏" },
      title: { en: "President & CEO, BUDDICA Inc.", ja: "株式会社BUDDICA 代表取締役社長（CEO）" },
    },
    Details: DecJointDetails,
    register: "https://peatix.com/event/5240906",
    type: "special",
  },
  {
    id: "2027-01-07",
    end: "2027-01-07",
    month: { en: "JAN", ja: "1月" },
    day: "7",
    weekday: { en: "Thu", ja: "木" },
    title: { en: "Monthly Meeting", ja: "月例会" },
    subtitle: { en: "From 7:00 PM｜Venue: Sanuki Peer Learning Hub｜Topic: \"Overcoming Trials to Build a Long-Lived Company\"", ja: "19:00〜｜会場：さぬきピアラーニングハブ｜演題「試練を乗り越えて長寿企業を創る」" },
    speaker: {
      name: { en: "Yuichi Kato", ja: "加藤 雄一 様" },
      title: {
        en: "Visiting Professor, Graduate Institute for Entrepreneurial Studies / Former President & CEO and Chairman, Advanex Inc. (TSE Standard: 5998)",
        ja: "事業創造大学院大学 客員教授／株式会社アドバネクス（東証スタンダード：5998）元代表取締役社長・会長",
      },
      links: [
        { match: ["事業創造大学院大学", "Graduate Institute for Entrepreneurial Studies"], href: "https://kaishi.ac.jp/graduate-school/" },
        { match: ["株式会社アドバネクス", "Advanex Inc."], href: "https://www.advanex.co.jp/" },
      ],
    },
    map: "https://www.google.com/maps/search/?api=1&query=%E3%81%95%E3%81%AC%E3%81%8D%E3%83%94%E3%82%A2%E3%83%A9%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E3%83%8F%E3%83%96",
    register: "https://kaib202701.peatix.com/",
    type: "monthly",
  },
  {
    id: "2027-02-17",
    end: "2027-02-17",
    month: { en: "FEB", ja: "2月" },
    day: "17",
    weekday: { en: "Wed", ja: "水" },
    title: { en: "Monthly Meeting", ja: "月例会" },
    subtitle: { en: "From 7:00 PM｜Venue: Sanuki Peer Learning Hub｜Topic: TBA", ja: "19:00〜｜会場：さぬきピアラーニングハブ｜演題：未定" },
    speaker: {
      name: { en: "Takeshi Ogiwara", ja: "荻原 猛 様" },
      title: {
        en: "President & CEO, Rocket Star Inc. / Founder and former President & CEO and Chairman, SOLDOUT, Inc. (formerly listed on TSE Prime: 6553) / Board Member, Tochigi Innovation Base (TCGIB) / EO Tokyo Central",
        ja: "株式会社ロケットスター 代表取締役社長／ソウルドアウト株式会社（元 東証プライム上場：6553）創業者・元代表取締役社長・会長／栃木イノベーションベース（TCGIB）理事／EO Tokyo Central",
      },
      links: [
        { match: ["株式会社ロケットスター", "Rocket Star Inc."], href: "https://rocketstar.co.jp/" },
        { match: ["ソウルドアウト株式会社", "SOLDOUT, Inc."], href: "https://www.sold-out.co.jp/" },
      ],
    },
    map: "https://www.google.com/maps/search/?api=1&query=%E3%81%95%E3%81%AC%E3%81%8D%E3%83%94%E3%82%A2%E3%83%A9%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E3%83%8F%E3%83%96",
    type: "monthly",
  },  {
    id: "2027-03-05",
    end: "2027-03-05",
    month: { en: "MAR", ja: "3月" },
    day: "5",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Expanded Monthly Meeting (co-hosted with the Department of Regional Management, Kagawa University)", ja: "拡大版月例会（香川大学 地域マネジメント学科との共催）" },
    subtitle: { en: "From 7:00 PM｜Venue: Kagawa University｜Topic: TBA", ja: "19:00〜｜会場：香川大学｜演題：未定" },
    speaker: {
      name: { en: "Kunihiro Tanaka", ja: "田中 邦裕 様" },
      title: {
        en: "President & CEO, SAKURA internet Inc. (TSE Prime: 3778) / Founder & Representative Director, Okinawa Innovation Base (OIB) / 5th President, EO Tokyo Platinum",
        ja: "さくらインターネット株式会社（東証プライム：3778）代表取締役社長／沖縄イノベーションベース（OIB）ファウンダー・代表理事／EO Tokyo Platinum 第5代会長",
      },
      links: [
        { match: ["さくらインターネット株式会社", "SAKURA internet Inc."], href: "https://www.sakura.ad.jp/" },
      ],
    },
    map: "https://www.google.com/maps/search/?api=1&query=%E9%A6%99%E5%B7%9D%E5%A4%A7%E5%AD%A6%20%E5%B9%B8%E7%94%BA%E3%82%AD%E3%83%A3%E3%83%B3%E3%83%91%E3%82%B9",
    type: "monthly",
  },
  {
    id: "2027-04-02",
    end: "2027-04-02",
    month: { en: "APR", ja: "4月" },
    day: "2",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Expanded Monthly Meeting & Recruiting Event", ja: "拡大版月例会　兼　リクルーティングイベント" },
    subtitle: { en: "From 7:00 PM｜Venue: TBA｜Topic: TBA", ja: "19:00〜｜会場：未定｜演題：未定" },
    speaker: {
      name: { en: "Yasushi Fujita", ja: "藤田 恭嗣 様" },
      title: {
        en: "President & CEO, MEDIA DO Co., Ltd. (TSE Prime: 3678) / Founder & Representative Director, Tokushima Innovation Base (TIB) / 24th President, EO Tokyo Central; EO Setouchi",
        ja: "株式会社メディアドゥ（東証プライム：3678）代表取締役社長 CEO／徳島イノベーションベース（TIB）ファウンダー・代表理事／EO Tokyo Central 第24期会長・EO Setouchi",
      },
      links: [{ match: ["株式会社メディアドゥ", "MEDIA DO Co., Ltd."], href: "https://mediado.jp/" }],
    },
    guest: { en: "Special guest: TBA", ja: "スペシャルゲスト：未定" },
    type: "monthly",
  },
  {
    id: "2027-05-14",
    end: "2027-05-14",
    month: { en: "MAY", ja: "5月" },
    day: "14",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Monthly Meeting", ja: "月例会" },
    subtitle: { en: "From 7:00 PM｜Topic: TBA", ja: "19:00〜｜演題：未定" },
    speaker: {
      name: { en: "Naoaki Mashita", ja: "間下 直晃 様" },
      title: {
        en: "Co-Chair, Silicon Valley Japan Platform / Founder, V-cube, Inc. (formerly listed on TSE Prime: 3681)",
        ja: "シリコンバレー・ジャパン・プラットフォーム 共同議長／株式会社ブイキューブ（元 東証プライム上場：3681）創業者",
      },
      links: [{ match: ["シリコンバレー・ジャパン・プラットフォーム", "Silicon Valley Japan Platform"], href: "https://svjp.org/organizations/naoaki-mashita" }],
    },
    type: "monthly",
  },
  {
    id: "2027-06-11",
    end: "2027-06-11",
    month: { en: "JUN", ja: "6月" },
    day: "11",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Monthly Meeting", ja: "月例会" },
    subtitle: { en: "From 7:00 PM｜Topic: TBA", ja: "19:00〜｜演題：未定" },
    speaker: {
      name: { en: "Hiroshi Fukudome", ja: "福留 大士 様" },
      title: {
        en: "Representative Director & President, Change Holdings, Inc. (TSE Prime: 3962) / Vice Representative Director, Kagoshima Innovation Base (KGIB) / EO Tokyo Central",
        ja: "株式会社チェンジホールディングス（東証プライム：3962）代表取締役兼執行役員社長／鹿児島イノベーションベース（KGIB）副代表理事／EO Tokyo Central",
      },
      links: [
        { match: ["株式会社チェンジホールディングス", "Change Holdings, Inc."], href: "https://www.changeholdings.co.jp/" },
      ],
    },
    type: "monthly",
  },
  {
    id: "2027-07-09",
    end: "2027-07-09",
    month: { en: "JUL", ja: "7月" },
    day: "9",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Monthly Meeting", ja: "月例会" },
    subtitle: { en: "From 7:00 PM｜Topic: TBA", ja: "19:00〜｜演題：未定" },
    speaker: {
      name: { en: "Miki Igarashi", ja: "五十嵐 幹 様" },
      title: {
        en: "President, Cross Marketing Group Inc. (TSE Standard: 3675) / 6th Representative Director, EO Tokyo Platinum",
        ja: "株式会社クロス・マーケティンググループ（東証スタンダード：3675）代表取締役社長／EO Tokyo Platinum 第6期代表理事",
      },
      links: [
        { match: ["株式会社クロス・マーケティンググループ", "Cross Marketing Group Inc."], href: "https://www.cm-group.co.jp/" },
      ],
    },
    type: "monthly",
  },
  {
    id: "2027-08-13",
    end: "2027-08-13",
    month: { en: "AUG", ja: "8月" },
    day: "13",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Monthly Meeting", ja: "月例会" },
    subtitle: { en: "From 7:00 PM｜Topic: TBA", ja: "19:00〜｜演題：未定" },
    speaker: {
      name: { en: "Hijiri Nakanishi", ja: "中西 聖 様" },
      title: {
        en: "President & CEO, MIGALO HOLDINGS Inc. (TSE Prime: 5535) / Founder & Representative Director, Kochi Innovation Base (KOIB) / EO Setouchi",
        ja: "ミガロホールディングス株式会社（東証プライム：5535）代表取締役社長／高知イノベーションベース（KOIB）ファウンダー・代表理事／EO Setouchi",
      },
      links: [
        { match: ["ミガロホールディングス株式会社", "MIGALO HOLDINGS Inc."], href: "https://www.migalo.co.jp/" },
      ],
    },
    type: "monthly",
  },
  {
    id: "2027-09-10",
    end: "2027-09-10",
    month: { en: "SEP", ja: "9月" },
    day: "10",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Monthly Meeting", ja: "月例会" },
    subtitle: { en: "From 7:00 PM｜Venue: Takamatsu (planned)｜Topic: TBA", ja: "19:00〜｜会場：高松予定｜演題：未定" },
    speaker: {
      name: { en: "Kayo Yoshida", ja: "吉田 佳代 様" },
      title: {
        en: "President & CEO (5th-generation brewer), Umenoyado Brewery Co., Ltd. (TSE Standard: 559A) / Vice President, EO Osaka",
        ja: "梅乃宿酒造株式会社（東証スタンダード：559A）代表取締役社長（5代目蔵元）／EO Osaka 副会長",
      },
      links: [
        { match: ["梅乃宿酒造株式会社", "Umenoyado Brewery Co., Ltd."], href: "https://www.umenoyado.com/" },
      ],
    },
    type: "monthly",
  },
  {
    id: "2027-10-08",
    end: "2027-10-08",
    month: { en: "OCT", ja: "10月" },
    day: "8",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Monthly Meeting", ja: "月例会" },
    subtitle: { en: "From 7:00 PM｜Topic: TBA", ja: "19:00〜｜演題：未定" },
    speaker: {
      name: { en: "Kimitaka Yoshimura", ja: "吉村 公孝 様" },
      title: {
        en: "President & CEO, Basis Corporation (TSE Growth: 4068) / Founder & Representative Director, Hiroshima Innovation Base (HIB) / Founding President, EO Setouchi; EO Tokyo Central",
        ja: "ベイシス株式会社（東証グロース：4068）代表取締役社長／広島イノベーションベース（HIB）ファウンダー・代表理事／EO Setouchi 初代会長・EO Tokyo Central",
      },
      links: [{ match: ["ベイシス株式会社", "Basis Corporation"], href: "https://www.basis-corp.jp/" }],
    },
    type: "monthly",
  },
  {
    id: "2027-11-12",
    end: "2027-11-12",
    month: { en: "NOV", ja: "11月" },
    day: "12",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Monthly Meeting (tentative)", ja: "月例会（仮）" },
    subtitle: { en: "From 7:00 PM｜Tentative date｜Details TBA", ja: "19:00〜｜日程仮｜詳細未定" },
    type: "monthly",
  },
  {
    id: "2027-12-10",
    end: "2027-12-10",
    month: { en: "DEC", ja: "12月" },
    day: "10",
    weekday: { en: "Fri", ja: "金" },
    title: { en: "Monthly Meeting (tentative)", ja: "月例会（仮）" },
    subtitle: { en: "From 7:00 PM｜Tentative date｜Details TBA", ja: "19:00〜｜日程仮｜詳細未定" },
    type: "monthly",
  },
];

/* ------------------------------------------------------------------ */

/** Small status pill: 開催予定 / 開催済み. */
function StatusPill({ past }: { past: boolean }) {
  const { language } = useLanguage();
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${past ? "bg-muted text-muted-foreground" : "bg-accent/10 text-accent"}`}
    >
      {past ? (language === "en" ? "Ended" : "開催済み") : language === "en" ? "Upcoming" : "開催予定"}
    </span>
  );
}

/** Speaker name + company line (company links out when a URL is known). */
/** True for the IB / EO parts of a speaker title. */
const isAffiliation = (part: string) => /イノベーションベース|Innovation Base|\bEO\b|^EO/.test(part);

function SpeakerLine({ speaker, large = false }: { speaker: Speaker; large?: boolean }) {
  const { language } = useLanguage();
  const sep = language === "en" ? " / " : "／";
  const parts = speaker.title[language].split(sep);
  const company = parts.filter((p) => !isAffiliation(p)).join(sep);
  const affiliation = parts.filter(isAffiliation).join(sep);
  return (
    <div className={`text-muted-foreground ${large ? "mt-3 text-sm" : "mt-1.5 text-xs"}`}>
      <p>
        {language === "en" ? "Speaker: " : "講師："}
        <span className={`font-semibold text-foreground ${large ? "text-base" : ""}`}>{speaker.name[language]}</span>
      </p>
      {speaker.links ? (
        <p>{linkCompanies(company, speaker.links)}</p>
      ) : speaker.href ? (
        <a
          href={speaker.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-primary transition hover:underline"
        >
          {company}
          <ExternalLink className="w-3 h-3" />
        </a>
      ) : (
        <p>{company}</p>
      )}
      {affiliation && <p className="mt-0.5">{affiliation}</p>}
    </div>
  );
}

/** Wraps every company name found in `text` in a link to that company's website. */
function linkCompanies(text: string, links: CompanyLink[]): ReactNode[] {
  const out: ReactNode[] = [];
  let rest = text;
  while (rest) {
    let hit: { at: number; name: string; href: string } | undefined;
    for (const link of links) {
      for (const name of link.match) {
        const at = rest.indexOf(name);
        if (at >= 0 && (!hit || at < hit.at)) hit = { at, name, href: link.href };
      }
    }
    if (!hit) {
      out.push(rest);
      break;
    }
    if (hit.at > 0) out.push(rest.slice(0, hit.at));
    out.push(
      <a key={out.length} href={hit.href} target="_blank" rel="noopener noreferrer" className="text-primary transition hover:underline">
        {hit.name}
        <ExternalLink className="ml-0.5 inline w-3 h-3 align-[-1px]" />
      </a>,
    );
    rest = rest.slice(hit.at + hit.name.length);
  }
  return out;
}

/** "Register (Peatix)" pill + "Event page" link. */
function EventLinks({ event, showRegister }: { event: ScheduleItem; showRegister: boolean }) {
  const { language } = useLanguage();
  return (
    <>
      {showRegister && event.register && (
        <a
          href={event.register}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white transition hover:bg-primary/90"
        >
          {language === "en" ? "Register (Peatix)" : "申し込む（Peatix）"}
          <ExternalLink className="w-3 h-3" />
        </a>
      )}
      {event.map && (
        <a
          href={event.map}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition hover:underline"
        >
          <MapPin className="w-3 h-3" />
          {language === "en" ? "Map" : "地図を見る"}
        </a>
      )}
      {event.href && (
        <a
          href={event.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition hover:underline"
        >
          {language === "en" ? "Event page" : "イベントページ"}
          <ExternalLink className="w-3 h-3" />
        </a>
      )}
    </>
  );
}

/** The next event, shown large at the top of the page with its details open. */
function FeaturedEvent({ event }: { event: ScheduleItem }) {
  const { language } = useLanguage();
  const special = event.type === "special";
  const Details = event.Details;
  return (
    <Card className={`p-5 sm:p-8 mb-8 border-2 shadow-md ${special ? "border-accent/40" : "border-primary/30"}`}>
      <p className={`mb-4 text-xs font-bold uppercase tracking-widest ${special ? "text-accent" : "text-primary"}`}>
        {language === "en" ? "Next Event" : "次回のイベント"}
      </p>
      <div className="flex gap-4 sm:gap-6">
        <div
          className={`flex w-20 sm:w-24 flex-shrink-0 flex-col items-center justify-center self-start rounded-lg py-3 ${
            special ? "bg-accent text-white" : "bg-primary text-white"
          }`}
        >
          <span className="text-xs font-semibold leading-none">{event.month[language]}</span>
          <span className="text-3xl sm:text-4xl font-bold leading-tight">{event.day}</span>
          <span className="text-xs leading-none opacity-90">{event.weekday[language]}</span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className={`text-2xl sm:text-3xl font-bold ${special ? "text-accent" : "text-primary"}`}>{event.title[language]}</h2>
            <StatusPill past={false} />
          </div>
          {event.speaker && <SpeakerLine speaker={event.speaker} large />}
          {event.guest && <p className="mt-2 text-sm text-muted-foreground">{event.guest[language]}</p>}
          {event.subtitle && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{event.subtitle[language]}</p>}
          {(event.href || event.map || (!Details && event.register)) && (
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
              <EventLinks event={event} showRegister={!Details} />
            </div>
          )}
        </div>
      </div>
      {Details && (
        <div className="mt-6 border-t border-border pt-6 [&>*:last-child]:mb-0">
          <Details past={false} />
        </div>
      )}
    </Card>
  );
}

/** One compact row in the schedule list; expands in place when it has details. */
function ScheduleRow({ event, past, open, onToggle }: { event: ScheduleItem; past: boolean; open: boolean; onToggle: () => void }) {
  const { language } = useLanguage();
  const special = event.type === "special";
  const Details = event.Details;
  const detailsId = `details-${event.id}`;
  return (
    <li
      className={`rounded-lg border p-3 sm:p-4 transition ${
        open ? "border-primary/40 bg-white shadow-sm" : special && !past ? "border-accent/30 bg-accent/5" : "border-border bg-white"
      }`}
    >
      <div className="flex gap-4">
        <div
          className={`flex w-16 flex-shrink-0 flex-col items-center justify-center self-start rounded-md py-2 ${
            past ? "bg-muted text-muted-foreground" : special ? "bg-accent/15 text-accent" : "bg-primary/10 text-primary"
          }`}
        >
          <span className="text-[11px] font-semibold leading-none">{event.month[language]}</span>
          <span className="text-xl font-bold leading-tight">{event.day}</span>
          <span className="text-[11px] leading-none opacity-80">{event.weekday[language]}</span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className={`text-sm font-semibold ${past ? "text-muted-foreground" : special ? "text-accent" : "text-foreground"}`}>
              {event.title[language]}
            </p>
            <StatusPill past={past} />
          </div>
          {event.speaker && <SpeakerLine speaker={event.speaker} />}
          {event.guest && <p className="mt-1.5 text-xs text-muted-foreground">{event.guest[language]}</p>}
          {event.subtitle && <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{event.subtitle[language]}</p>}

          {(Details || event.href || event.map || (event.register && !past)) && (
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
              {Details && (
                <button
                  type="button"
                  onClick={onToggle}
                  aria-expanded={open}
                  aria-controls={detailsId}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition hover:underline"
                >
                  {open ? (language === "en" ? "Hide details" : "詳細を閉じる") : language === "en" ? "Show details" : "詳細を見る"}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
              )}
              <EventLinks event={event} showRegister={!past} />
            </div>
          )}
        </div>
      </div>

      {Details && open && (
        <div id={detailsId} className="mt-4 border-t border-border pt-5 sm:px-2 [&>*:last-child]:mb-0">
          <Details past={past} />
        </div>
      )}
    </li>
  );
}

/* ------------------------------------------------------------------ */

export default function WhatsNew() {
  const { language } = useLanguage();

  // Local date as YYYY-MM-DD, so an event stays "upcoming" through its last day.
  const today = new Date().toLocaleDateString("sv-SE");
  const isPast = (item: ScheduleItem) => item.end < today;

  const upcomingAll = SCHEDULE.filter((item) => !isPast(item));
  const featured = upcomingAll[0];
  const upcoming = upcomingAll.slice(1);
  const pastByYear = SCHEDULE.filter(isPast).reduce<Record<string, ScheduleItem[]>>((acc, item) => {
    (acc[item.id.slice(0, 4)] ??= []).push(item);
    return acc;
  }, {});

  // Expanded rows and past-year groups (keys: event id or "past-YYYY"). Everything starts closed.
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());
  const toggle = (id: string) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  useSEO(
    language === "en"
      ? {
          title: "KAIB Monthly Meetings | News & Events",
          description:
            "KAIB (Kagawa Innovation Base) monthly meetings and events: the next event, the upcoming schedule, and past events.",
          path: "/en/whatsnew",
        }
      : {
          title: "KAIB月例会 | ニュース＋イベント案内",
          description: "KAIB（香川イノベーションベース）の月例会・イベント情報。次回イベントの詳細とお申し込み、今後のスケジュール、過去のイベントを掲載しています。",
          path: "/whatsnew",
        },
  );

  return (
    <div className="min-h-screen bg-white">
      <Navigation activePage="whatsnew" />

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container max-w-4xl">
          <h1 className="text-4xl font-bold text-primary mb-4">{language === "en" ? "News" : "ニュース"}</h1>
          <p className="text-lg text-muted-foreground mb-12">
            {language === "en" ? "Latest news and event information from KAIB" : "KAIB の最新情報とイベント情報をお知らせいたします。"}
          </p>

          {/* Past events — collapsed, oldest first so the page reads in date order */}
          {Object.entries(pastByYear)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([year, items]) => {
              const key = `past-${year}`;
              const open = openIds.has(key);
              return (
                <div key={key} className="mb-6">
                  <button
                    type="button"
                    onClick={() => toggle(key)}
                    aria-expanded={open}
                    aria-controls={key}
                    className="flex w-full items-center justify-between gap-3 rounded-lg bg-muted/60 px-4 py-3 text-left transition hover:bg-muted"
                  >
                    <span className="text-sm font-bold text-muted-foreground">
                      {language === "en" ? `Past events in ${year} (${items.length})` : `${year}年の過去のイベント（${items.length}件）`}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && (
                    <ol id={key} className="mt-3 space-y-3">
                      {items.map((event) => (
                        <ScheduleRow key={event.id} event={event} past open={openIds.has(event.id)} onToggle={() => toggle(event.id)} />
                      ))}
                    </ol>
                  )}
                </div>
              );
            })}

          {/* Next event — the largest block on the page */}
          {featured && <FeaturedEvent event={featured} />}

          {/* Upcoming schedule */}
          <Card className="p-5 sm:p-8 mb-8 border-l-4 border-l-accent">
            <div className="flex items-center gap-3 mb-4">
              <CalendarDays className="w-7 h-7 text-accent" />
              <h2 className="text-2xl font-bold text-foreground">{language === "en" ? "Upcoming Schedule" : "今後のスケジュール"}</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {language === "en"
                ? 'Listed in date order. Tap "Show details" to open an event.'
                : "日付順に掲載しています。各イベントは「詳細を見る」から開けます。"}
            </p>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                {language === "en" ? "Monthly meeting" : "月例会"}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                {language === "en" ? "Special / joint event" : "特別・合同イベント"}
              </span>
            </div>

            <ol className="space-y-3">
              {upcoming.map((event, i) => {
                const year = event.id.slice(0, 4);
                const newYear = i === 0 || upcoming[i - 1].id.slice(0, 4) !== year;
                return (
                  <Fragment key={event.id}>
                    {newYear && (
                      <li className={`flex items-center gap-3 text-sm font-bold text-foreground ${i === 0 ? "" : "pt-4"}`}>
                        {language === "en" ? year : `${year}年`}
                        <span aria-hidden="true" className="h-px flex-1 bg-border" />
                      </li>
                    )}
                    <ScheduleRow event={event} past={false} open={openIds.has(event.id)} onToggle={() => toggle(event.id)} />
                  </Fragment>
                );
              })}
            </ol>

          </Card>

          {/* Instagram */}
          <Card className="p-6 mb-8 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200">
            <a href="https://www.instagram.com/kaibkagawa/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center flex-shrink-0">
                <Instagram className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition">
                  {language === "en" ? "Follow KAIB on Instagram" : "KAIB公式Instagram"}
                </h3>
                <p className="text-sm text-muted-foreground">@kaibkagawa</p>
              </div>
              <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition flex-shrink-0" />
            </a>
          </Card>

          {/* xIB JAPAN Network Info */}
          <Card className="p-6 bg-green-50 border border-green-200">
            <h3 className="font-semibold text-green-900 mb-2">
              🌍 {language === "en" ? "Part of xIB JAPAN Network" : "xIB JAPAN ネットワークの一部"}
            </h3>
            <p className="text-sm text-green-800">
              {language === "en"
                ? "KAIB is part of xIB JAPAN, a network that brings together Innovation Bases active across Japan."
                : "KAIB は、各県で活動するイノベーションベースを束ねるxIB JAPAN ネットワークの一部です。"}
            </p>
            <a
              href="https://xibase.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-green-900 font-semibold hover:underline mt-2 inline-block"
            >
              {language === "en" ? "Learn about xIB JAPAN →" : "xIB JAPAN を詳しく →"}
            </a>
          </Card>
        </div>
      </section>
    </div>
  );
}
