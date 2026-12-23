import Link from 'next/link'
import { AjrRatingScale } from '@/components/AjrRatingScale'
import { localizedHref } from '@/i18n/alternates'

export function AjrCommon() {
  const L = (p: string) => localizedHref('zh-Hant', p)
  return (
    <>
      <p><strong>AJR 評級是依據期刊生命週期給出的絕對評級，並非引文分區，不應解讀為學科內的相對排名。</strong></p>
      <h2 id="scope">哪些期刊參與評級</h2>
      <p>
        AJR 僅對<Link href={L('/core-collection/')}>核心合集</Link>期刊發布。評級依據期刊自身網站上的證據，POSI 每月為核心合集期刊收集並查核這些證據。其他期刊（包括透過期刊檢索和期刊目錄找到的期刊）不顯示 AJR，即沒有得分、評級或生命週期階段，其引文表現由 PNCI、PCS 與引文排名體現。
      </p>
      <h2 id="evidence">證據來源</h2>
      <p>編輯治理、研究誠信與透明度依據公開證據評級，按以下順序採用：</p>
      <ul>
        <li><strong>期刊自身網站</strong>：其政策頁面，在每月執行中收集。</li>
        <li>
          <strong>出版商統一政策</strong>：若出版商聲明某項政策（出版倫理、更正、作者署名、利益衝突、AI 使用、資料、相似度檢測、研究倫理、投訴、版權、所有權、廣告）適用於其所有期刊，且 POSI 已核實該頁面，則期刊沿用該政策。編委會、同行評議流程、取用模式與費用等期刊專屬事項從不沿用。
        </li>
        <li>
          <strong>期刊自身的 Crossref 記錄</strong>：在近三年出版的最新文章中（最多 100 篇，至少 20 篇），若至少一半帶有已出版文章的授權資訊，即視為其版權與授權條款的證據；若至少一半帶有 Crossmark 更新政策，即視為其更正與撤稿政策。單篇文章中的聲明（審查日期、利益衝突、資料可用性）不視為期刊政策。
        </li>
      </ul>
      <p>
        後一來源只補充前一來源無法確定的內容，從不覆蓋期刊網站所顯示的資訊。無法訪問的證據不計為期刊的不利因素。此即證據覆蓋規則 EC-1.1，自 2026 年 10 月（10 月 7 日）重新評級起由 AJR-E-1.2 與 AJR-M-1.2 採用。
      </p>
      <h2 id="scale">評級標尺</h2>
      <p>所有 AJR 評級均按同一張表由 AJR 得分換算：</p>
      <AjrRatingScale locale="zh-Hant" />
      <p>
        示例：AJR-E 85.72 / 100 為評級 A；AJR-M 82.64 / 100 為評級 A−。評級不是分區，也不與同學科其他期刊相比較。此前發布的 E-Q 與 M-Q 分區已撤回，不會換算為評級。
      </p>
      <h2 id="lifecycle">生命週期</h2>
      <ul>
        <li><strong>觀察期</strong>：首次出版後 0–11 個月，不評分。</li>
        <li><strong>AJR-E</strong>，早期期刊評級：12–59 個月。</li>
        <li><strong>AJR-M</strong>，成熟期刊評級：60 個月及以上。</li>
      </ul>
      <p>
        期刊所處的生命週期階段不決定其引文排名；引文排名依據期刊在其 PSC 類別內的 PNCI 計算（見<Link href={L('/methodology/#ranking')}>評價方法</Link>）。
      </p>
      <h2 id="updates">更新</h2>
      <p>
        核心合集期刊每月 7 日重新評級。每次執行都會重新從期刊網站、其 Crossref 記錄與 OpenAlex 收集證據，並按評級日期計算生命週期階段，因此期刊在滿 12 個月時由觀察期進入 AJR-E，滿 60 個月時進入 AJR-M，無需等待複核。某次執行中無法訪問的證據不計為期刊的不利因素，而是沿用此前的證據。每項評級均註明日期與模型版本。
      </p>
    </>
  )
}
