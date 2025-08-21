import type { NextPage } from "next";
import Head from "next/head";
import { useState } from "react";
import { useAppContext } from "../contexts/AppContext";
import Login from "../components/Login";
import Presupuesto from "../components/Presupuesto";
import RegistroGastos from "../components/RegistroGastos";

const Home: NextPage = () => {
  const { isLoggedIn, logout } = useAppContext();
  const [activeTab, setActiveTab] = useState<'presupuesto' | 'gastos'>('presupuesto');

  if (!isLoggedIn) {
    return <Login />;
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Head>
        <title>Administrador de Gastos Personales</title>
        <meta name="description" content="Aplicación para administrar gastos personales" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        padding: '1rem 0',
        marginBottom: '2rem'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ margin: 0, color: '#333' }}>Administrador de Gastos Personales</h1>
          <button
            onClick={logout}
            style={{
              padding: '8px 16px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          borderBottom: '1px solid #ddd'
        }}>
          <button
            onClick={() => setActiveTab('presupuesto')}
            style={{
              padding: '12px 24px',
              backgroundColor: activeTab === 'presupuesto' ? '#0070f3' : 'transparent',
              color: activeTab === 'presupuesto' ? 'white' : '#333',
              border: 'none',
              borderBottom: activeTab === 'presupuesto' ? '2px solid #0070f3' : 'none',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Presupuesto Mensual
          </button>
          
          <button
            onClick={() => setActiveTab('gastos')}
            style={{
              padding: '12px 24px',
              backgroundColor: activeTab === 'gastos' ? '#0070f3' : 'transparent',
              color: activeTab === 'gastos' ? 'white' : '#333',
              border: 'none',
              borderBottom: activeTab === 'gastos' ? '2px solid #0070f3' : 'none',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Registro de Gastos
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'presupuesto' && <Presupuesto />}
        {activeTab === 'gastos' && <RegistroGastos />}
      </div>
    </div>
  );
};

export default Home;
