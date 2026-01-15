import { createClient } from '@supabase/supabase-js'

interface HNNews {
  id: number
  title: string
  link: string
  created_at: string
}

async function getNews(): Promise<HNNews[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase credentials')
    return []
  }

  const supabase = createClient(supabaseUrl, supabaseKey)
  
  const { data, error } = await supabase
    .from('hn_news')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching news:', error)
    return []
  }

  return data || []
}

export default async function Home() {
  const news = await getNews()

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <header className="border-b border-amber-200 bg-gradient-to-r from-amber-500 to-orange-500 shadow-lg">
        <div className="mx-auto max-w-4xl px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur">
              <span className="text-2xl font-bold text-white">Y</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">
                Hacker News Reader
              </h1>
              <p className="text-sm text-amber-100">
                实时抓取 · Powered by Supabase
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 py-8">
        {news.length === 0 ? (
          <div className="rounded-2xl border border-amber-200 bg-white/60 backdrop-blur p-12 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
              <svg className="h-8 w-8 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">暂无数据</h2>
            <p className="text-gray-600 max-w-md mx-auto">
              请先配置 Supabase 环境变量，然后运行爬虫脚本抓取数据。
            </p>
            <div className="mt-6 p-4 bg-gray-50 rounded-lg text-left max-w-sm mx-auto">
              <code className="text-sm text-gray-700">
                cd crawler && python main.py
              </code>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                共 <span className="font-semibold text-amber-600">{news.length}</span> 条新闻
              </p>
              <div className="text-xs text-gray-500">
                最后更新: {news[0]?.created_at ? new Date(news[0].created_at).toLocaleString('zh-CN') : '-'}
              </div>
            </div>

            <div className="space-y-3">
              {news.map((item, index) => (
                <article
                  key={item.id}
                  className="group rounded-xl border border-amber-100 bg-white/80 backdrop-blur p-5 shadow-sm transition-all hover:border-amber-300 hover:shadow-md hover:bg-white"
                >
                  <div className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 text-sm font-bold text-amber-700">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <h2 className="text-base font-medium text-gray-800 leading-relaxed group-hover:text-amber-700 transition-colors line-clamp-2">
                          {item.title}
                        </h2>
                        <p className="mt-2 text-xs text-gray-500 truncate">
                          {item.link}
                        </p>
                      </a>
                    </div>
                    <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-amber-200 bg-white/50 backdrop-blur mt-auto">
        <div className="mx-auto max-w-4xl px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
            <p>
              数据来源:{' '}
              <a 
                href="https://news.ycombinator.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-amber-600 hover:text-amber-700 font-medium"
              >
                Hacker News
              </a>
            </p>
            <p className="flex items-center gap-2">
              <span>Built with</span>
              <span className="font-semibold text-gray-800">Next.js</span>
              <span>+</span>
              <span className="font-semibold text-emerald-600">Supabase</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// 每次请求都重新获取数据
export const dynamic = 'force-dynamic'
