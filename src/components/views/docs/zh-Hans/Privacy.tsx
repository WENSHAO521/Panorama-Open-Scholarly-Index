import Link from 'next/link'
import { PageHeader } from '@/components/db'
import { localizedHref } from '@/i18n/alternates'
import { td } from '../shared/Privacy'

export const meta = {
  title: '隐私政策',
  description: 'posi.panorama-sg.com 如何处理个人数据：无 Cookie 的访问统计、托管服务、您的浏览器向注册机构发出的请求、电子邮件、您的权利，以及如何联系 POSI。',
}

const L = (p: string) => localizedHref('zh-Hans', p)

export function Page() {
  return (
    <div>
      <PageHeader locale="zh-Hans" title="隐私政策" crumbs={[{ label: 'POSI', href: L('/') }, { label: '法律信息' }, { label: '隐私政策' }]}>
        <p className="max-w-[68ch]">
          本政策说明您使用 posi.panorama-sg.com（“POSI”）时会处理哪些个人数据、处理的原因与期限、还有谁会接收这些数据，以及您享有的权利。最后更新于 2026 年 12 月 23 日。
        </p>
      </PageHeader>

      <div className="doc">
        <p className="callout">
          本译文仅供参考。中文译文与<Link href="/privacy/">英文版本</Link>如有任何不一致，以英文版本为准。
        </p>

        <section aria-labelledby="controller">
          <h2 id="controller">1. 责任方</h2>
          <p>
            POSI 由香港特别行政区的 Panorama Scholarly Group Ltd.（“我们”）出版。根据香港《个人资料（私隐）条例》（第 486 章），我们是资料使用者；就欧盟及英国《通用数据保护条例》（GDPR）而言，我们是数据控制者。隐私问题请联系：<a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>。
          </p>
        </section>

        <section aria-labelledby="summary">
          <h2 id="summary">2. 概要</h2>
          <ul>
            <li>您无需注册账户即可使用 POSI 的全部功能，我们也不会询问您的身份。</li>
            <li>POSI 不设置任何自有 Cookie，不投放广告，也不进行跨站追踪或访客画像。</li>
            <li>我们使用 Cloudflare Web Analytics 统计访问量，该服务不使用 Cookie，也不记录检索词。</li>
            <li>文献检索由您的浏览器直接发送至公开的学术注册机构，不经过 POSI。</li>
            <li>我们不出售、出租或交易个人数据。</li>
          </ul>
        </section>

        <section aria-labelledby="data">
          <h2 id="data">3. 我们处理哪些数据及原因</h2>

          <h3>3.1 访问统计</h3>
          <p>
            POSI 使用 Cloudflare Web Analytics 了解哪些页面被使用以及页面加载速度。页面打开时，一个小脚本会发送页面路径、来源页面、浏览器与操作系统类型、屏幕尺寸、依据网络连接推断的国家/地区，以及页面加载耗时。它不设置 Cookie，不使用本地存储，不对您的设备进行指纹识别，也不会在其他网站上追踪您。页面地址中包含检索词的查询部分不会被发送。我们只能看到汇总后的计数，不会用其识别任何人。
          </p>

          <h3>3.2 托管与安全</h3>
          <p>
            POSI 由 Cloudflare 提供服务。为传送页面并防止网站被滥用，Cloudflare 会处理标准的连接数据，例如 IP 地址、请求地址、时间与浏览器类型。在需要区分真人与自动化流量时，Cloudflare 可能会设置一个严格必要的安全 Cookie。POSI 本身不保存服务器日志。
          </p>

          <h3>3.3 保存在您浏览器中的信息</h3>
          <p>
            有几类信息保存在您自己的设备上，从不发送给我们：您选择的浅色或深色主题（本地存储，直至您清除为止），以及最近的文献检索结果（会话存储，关闭标签页即删除），以免重复发出相同请求。您的研究工作区——保存的文献、标签、笔记、保存的检索与检索历史——只存放在您的浏览器中（IndexedDB），从不上传到 POSI。
          </p>

          <h3>3.4 您的浏览器向学术注册机构发出的请求</h3>
          <p>
            文献检索、文献页面、引文导出与证书核查会由您的浏览器直接将查询发送至公开服务，不经过 POSI。这些服务都会收到查询内容及您的 IP 地址，并按其各自的隐私政策处理：
          </p>
          <div className="ledger-scroll">
            <table className="ledger">
              <thead><tr><th>服务</th><th>用途</th></tr></thead>
              <tbody>
                <tr><td className={td}>OpenAlex（api.openalex.org）</td><td className={td}>文献检索与详情、证书核查</td></tr>
                <tr><td className={td}>Crossref（api.crossref.org）</td><td className={td}>DOI 元数据与检索、出版后更新通知（更正、撤稿），以及 OpenAlex 无法提供结果时的备用来源</td></tr>
                <tr><td className={td}>DataCite（api.datacite.org）、Zenodo（zenodo.org）</td><td className={td}>在 Crossref 以外注册的 DOI</td></tr>
                <tr><td className={td}>Europe PMC（www.ebi.ac.uk）、Semantic Scholar（api.semanticscholar.org）</td><td className={td}>文献检索，与 OpenAlex 同步检索</td></tr>
                <tr><td className={td}>ROR（api.ror.org）</td><td className={td}>机构检索；出版商标识候选来自上方的 OpenAlex</td></tr>
                <tr><td className={td}>上述服务与 POSI 数据层</td><td className={td}>服务状态页由你的浏览器向每个服务发送一次最轻量的只读请求以检查可达性；不携带关于你的查询</td></tr>
                <tr><td className={td}>doi.org</td><td className={td}>查明 DOI 的注册机构</td></tr>
                <tr><td className={td}>Open Library（openlibrary.org）、Google Books（googleapis.com）</td><td className={td}>按 ISBN 引用时获取图书信息</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            期刊检索、期刊概况、排名与评价方法页面均由 POSI 提供，不会联系上述任何服务。
          </p>

          <h3>3.5 您发送给我们的信息</h3>
          <p>
            认证申请、更正及其他咨询均通过电子邮件 posi@panorama-sg.com 发送给我们；POSI 没有会保存您所填写内容的网页表单。我们仅将您的姓名、电子邮件地址、所属机构与留言用于处理您的请求，涉及编辑事务时，也用于保存所作决定的记录。
          </p>
          <p>
            您在出具证书时输入的姓名、所属机构与用途，仅在您的浏览器中写入证书，不会发送给我们。
          </p>

          <h3>3.6 书目元数据</h3>
          <p>
            与文献一同显示的作者姓名、ORCID iD 与所属机构，来自出版商通过 Crossref 与 OpenAlex 公开的元数据。POSI 显示这些信息以描述学术记录。如需更正，请联系出版商或注册机构，详见<Link href={L('/docs/data/#corrections')}>数据来源与获取</Link>。您也可以写信给我们，我们会告诉您应联系的来源。
          </p>

          <h3 id="ai-assistant">3.7 AI 检索助手</h3>
          <p>
            AI 检索助手为可选功能，在您提问之前不会运行。您可在每日限额内免费使用，也可使用自己的 AI 服务 API 密钥。
          </p>
          <p>
            免费使用：您的问题、此前的对话以及检索到的书目记录（含摘要）会经 POSI 在 Cloudflare 的服务器，传送至 Cloudflare 运行的 AI 模型（Workers AI）。POSI 不保存这些内容，<a href="https://developers.cloudflare.com/workers-ai/platform/data-usage/" target="_blank" rel="noopener noreferrer">Cloudflare 也不会将其用于训练 AI 模型</a>。为执行每日限额，提问次数会以由您的 IP 地址与日期生成的代码为标识，在 Cloudflare 保存至协调世界时 0 时。
          </p>
          <p>
            使用自己的密钥：密钥只存放在您的浏览器中：默认存于会话存储，关闭标签页即删除；如您选择记住，则存于本地存储，直至您移除。密钥从不发送给 POSI。
          </p>
          <p>
            使用自己的密钥时，当您提问或提交检索结果时，您的浏览器会将密钥、问题、此前的对话以及检索到的书目记录（含摘要）直接发送至您选择的服务。该服务同时会收到您的 IP 地址，并作为独立服务提供方，按其自身的隐私政策处理上述信息：
          </p>
          <ul>
            <li><a href="https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html" target="_blank" rel="noopener noreferrer">DeepSeek</a>：数据存储于中华人民共和国</li>
            <li><a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Claude (Anthropic)</a>：位于美国</li>
            <li><a href="https://openrouter.ai/privacy" target="_blank" rel="noopener noreferrer">OpenRouter</a>：位于美国；将 ChatGPT、Gemini、Qwen 与 GLM 的请求转交 OpenAI、Google 或运行该模型的公司</li>
            <li><a href="https://platform.kimi.ai/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.ai, Moonshot AI)</a>：数据可能存储于您所在国家/地区以外</li>
            <li><a href="https://platform.kimi.com/docs/agreement/userprivacy" target="_blank" rel="noopener noreferrer">Kimi (kimi.com, Moonshot AI)</a>：数据存储于中华人民共和国</li>
          </ul>
          <p>
            POSI 不保存上述任何对话；重新加载或离开网站后，对话即消失。请勿输入机密或个人信息。
          </p>
        </section>

        <section aria-labelledby="basis">
          <h2 id="basis">4. 法律依据</h2>
          <p>
            在适用 GDPR 的情况下，我们依据的是运营、保护和改进公开学术索引的正当利益（第 3.1、3.2、3.6 和 3.7 节），以及在您写信给我们时按您的要求采取相应步骤（第 3.5 节）。在您设备上的存储（第 3.3 节）仅限于您所使用功能严格必要的范围。个人数据仅为上述目的收集，不作其他用途。
          </p>
        </section>

        <section aria-labelledby="retention">
          <h2 id="retention">5. 保存期限</h2>
          <ul>
            <li>访问统计：由 Cloudflare 按其保存规则以汇总形式保存一段有限时间。</li>
            <li>连接与安全数据：Cloudflare 仅在传送与保护服务所需的期限内保存。</li>
            <li>电子邮件：在您的请求处理期间保存；此后仅在其记录编辑决定时保存。</li>
            <li>浏览器存储：由您控制，清除浏览器数据即可删除。</li>
          </ul>
        </section>

        <section aria-labelledby="recipients">
          <h2 id="recipients">6. 数据接收方</h2>
          <p>
            Cloudflare, Inc. 依据其数据处理条款，作为我们的服务提供商提供托管、安全与访问统计服务。我们的电子邮件服务商保存您发送给我们的邮件。除此之外，我们仅在法律要求时披露个人数据。第 3.4 节所列的注册机构作为独立服务提供方，直接接收来自您浏览器的请求；如您使用 AI 检索助手，您所选择的服务（第 3.7 节）亦然。
          </p>
        </section>

        <section aria-labelledby="transfers">
          <h2 id="transfers">7. 跨境传输</h2>
          <p>
            Cloudflare 运营全球网络，因此数据可能在香港以外及您所在国家/地区以外处理。在适用 GDPR 的情况下，此类传输依据 Cloudflare 在欧盟–美国数据隐私框架下的认证，或欧盟委员会的标准合同条款。
          </p>
        </section>

        <section aria-labelledby="rights">
          <h2 id="rights">8. 您的权利</h2>
          <p>
            您可以询问我们是否持有您的个人数据，要求获取副本，并要求我们更正。在适用 GDPR 的情况下，您还可以要求我们删除或限制处理您的数据，反对基于我们正当利益的处理，并以可携带的形式获取您提供给我们的数据。请写信至 <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>；我们会在香港条例规定的 40 日内答复，在 GDPR 要求一个月内答复的情况下则更早答复。由于 POSI 不识别访客身份，除您通过电子邮件发送给我们的内容外，我们通常不持有关于您的任何数据。
          </p>
          <p>
            您也可以向香港个人资料私隐专员公署，或向您居住或工作所在地的数据保护机构投诉。
          </p>
        </section>

        <section aria-labelledby="security">
          <h2 id="security">9. 安全</h2>
          <p>
            POSI 是仅通过 HTTPS 提供服务的静态网站，并设有内容安全策略，限制页面可以联系的外部服务。网站没有可被攻破的用户数据库。
          </p>
        </section>

        <section aria-labelledby="children">
          <h2 id="children">10. 儿童</h2>
          <p>
            POSI 是面向成年人的研究工具，并非针对儿童。我们不会在知情的情况下收集儿童的个人数据。
          </p>
        </section>

        <section aria-labelledby="changes">
          <h2 id="changes">11. 政策变更</h2>
          <p>
            任何变更都会在本页公布，并更新页首日期。影响您数据使用方式的变更也会在<Link href={L('/announcements/')}>新闻动态</Link>中公告。
          </p>
        </section>

        <section aria-labelledby="contact">
          <h2 id="contact">12. 联系方式</h2>
          <p>
            Panorama Scholarly Group Ltd.，香港特别行政区 &middot;{' '}
            <a href="mailto:posi@panorama-sg.com">posi@panorama-sg.com</a>
          </p>
        </section>
      </div>
    </div>
  )
}
