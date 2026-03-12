import { StoryBar } from './components/StoryBar'

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-pink-500/30">
      {/* 
        Header Section
      */}
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-pink-500 to-yellow-500 bg-clip-text text-transparent">24hr Story Feature</h1>
        </div>
      </header>

      {/* 
        Stories Feed 
      */}
      <StoryBar />

      {/* 
        Mock Main Feed content to show off visual aesthetic context
      */}
      <main className="max-w-xl mx-auto py-8 px-4 flex flex-col gap-12">
        {[1, 2, 3].map((post) => (
          <article key={post} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600" />
              <div>
                <h3 className="font-semibold text-sm">user_name</h3>
                <p className="text-xs text-neutral-500">2 hours ago</p>
              </div>
            </div>
            
            <div className="aspect-[4/5] w-full rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                <p className="text-neutral-500 font-medium">Post Image Placeholder</p>
            </div>
            
            <div className="flex flex-col gap-2">
              <p className="text-sm">
                <span className="font-semibold mr-2">user_name</span>
                Just setting up my new stories feature using React and Tailwind CSS v4! It's super fast.
              </p>
            </div>
          </article>
        ))}
      </main>
    </div>
  )
}

export default App
