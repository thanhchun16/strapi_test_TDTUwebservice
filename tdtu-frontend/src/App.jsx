import { Homepage, BlogContent_Page, } from "./pages";
import { Routes, Route } from "react-router-dom"
import useFetcgh from "./hooks/useFetcgh";

export default function App() {
  let {data, loading, error} = useFetcgh("http://172.16.17.92:1337/api/blogs?populate=*")
  if (loading) return <h1>Loading...</h1>
  if (error) return <h1>Error: {error}</h1>
  

  return (
    <div className="min-h-screen bg-slate-900">
      <Routes>
        <Route path="/" element={<Homepage blogs={data?data:""} />}>
        </Route>
        <Route path="/blog/:id" element={<BlogContent_Page blogs={data?data:""} />}>
        </Route>
      </Routes>
    </div>
  )
}