import useAuthStore from "../store/useAuthStore";

const Dashboard = () => {
  const { user, logout } = useAuthStore();
  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-4xl mx-auto flex justify-between items-center bg-slate-900 p-6 rounded-xl border border-slate-800">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user?.name}!</h1>
          <p className="text-slate-400 text-sm">Role: {user?.role}</p>
        </div>
        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default Dashboard