// React Router
import { createBrowserRouter, Navigate } from "react-router-dom"
import Login from './pages/login'
import Error from './pages/error'
import Home from './pages/home'

// Clientes
import Clientes from './pages/cliente'
import ClientesCreate from './pages/cliente/create'
import ClientesEdit from './pages/cliente/edit'

// Contas Correntes
import Contas from './pages/conta'
import ContasCreate from './pages/conta/create'
import ContasEdit from './pages/conta/edit'

// Extratos
import Extrato from './pages/extrato'
import ExtratoCreate from './pages/extrato/create'
import ExtratoEdit from './pages/extrato/edit'

// Aplicações 
import Aplicacoes from './pages/aplicacoes'
import AplicacoesCreate from './pages/aplicacoes/create'
import AplicacoesEdit from './pages/aplicacoes/edit'

const router = createBrowserRouter([
    { 
        path: "/", 
        element: <Navigate to="/login" replace />
    },
    {
        path: "/login", 
        element: <Login />,
    },
    {
        path: "/error", 
        element: <Error />,
    },
    { 
        path: "/home", 
        element: <Home />,
    },

    // Clientes
    {
        path: "/clientes", 
        element: <Clientes />,
    },
    {
        path: "/clientes/create", 
        element: <ClientesCreate />,
    },
    {
        path: "/clientes/edit", 
        element: <ClientesEdit />,
    },

    // Contas Correntes
    {
        path: "/conta", 
        element: <Contas />,
    },
    {
        path: "/conta/create", 
        element: <ContasCreate />,
    },
    {
        path: "/conta/edit", 
        element: <ContasEdit />,
    },

    // Extratos
    {
        path: "/extrato", 
        element: <Extrato />,
    },
    {
        path: "/extrato/create", 
        element: <ExtratoCreate />,
    },
    {
        path: "/extrato/edit", 
        element: <ExtratoEdit />,
    },

    // Aplicações 
    {
        path: "/aplicacoes", 
        element: <Aplicacoes />,
    },
    {
        path: "/aplicacoes/create", 
        element: <AplicacoesCreate />,
    },
    {
        path: "/aplicacoes/edit", 
        element: <AplicacoesEdit />,
    },
])

export default router