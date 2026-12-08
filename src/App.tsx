import { Route, Routes } from 'react-router'
import Layout from './components/Layout.tsx'
import CityPage from './pages/CityPage.tsx'
import DashboardPage from './pages/DashboardPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import PlaygroundPage from './pages/PlaygroundPage.tsx'

// The app's routes: which component shows for which URL.
// Every route is nested inside <Layout>, so they all share the app bar.
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="city/:id" element={<CityPage />} />
        <Route path="playground" element={<PlaygroundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
