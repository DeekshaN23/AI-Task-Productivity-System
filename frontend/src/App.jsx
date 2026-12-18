import { AuthProvider, useAuth } from './context/AuthContext';
import AuthScreen from './components/AuthScreen';
import Dashboard from './pages/Dashboard';
function AppContent(){const {user,checking}=useAuth();if(checking)return <div className="app-loading"><div className="loader"/>Preparing your workspace...</div>;return user?<Dashboard/>:<AuthScreen/>;}
export default function App(){return <AuthProvider><AppContent/></AuthProvider>;}
