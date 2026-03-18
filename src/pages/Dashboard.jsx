import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import supabase from '../lib/SupabaseClient'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        navigate('/login')
      } else {
        setUser(user)
      }
    }
    getUser()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
        {user && (
          <p className="text-gray-600 mb-6">Logged in as: <span className="font-semibold">{user.email}</span></p>
        )}
        <button
          onClick={handleLogout}
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
        >
          Logout
        </button>
      </div>
    </div>
  )
}