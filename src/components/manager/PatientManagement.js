import React, { useState, useEffect } from 'react';
import { Users, Search, DollarSign, TrendingUp, TrendingDown, Calendar, Filter, Download, Eye, User } from 'lucide-react';

const PatientManagement = ({ patients, onPatientsUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showFinancialDetails, setShowFinancialDetails] = useState(false);

  // Generate financial data for patients (simulated data)
  const generateFinancialData = (patient) => {
    const baseAmount = Math.floor(Math.random() * 50000) + 10000; // 10,000 - 60,000 TL
    const visits = Math.floor(Math.random() * 20) + 5; // 5-25 visits
    const totalIncome = baseAmount + (visits * 500); // 500 TL per visit
    
    return {
      totalIncome: totalIncome,
      totalExpenses: Math.floor(totalIncome * 0.3), // 30% expenses
      netProfit: totalIncome - Math.floor(totalIncome * 0.3),
      visits: visits,
      lastPayment: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      paymentHistory: generatePaymentHistory(visits, totalIncome)
    };
  };

  const generatePaymentHistory = (visits, totalIncome) => {
    const history = [];
    const avgPayment = Math.floor(totalIncome / visits);
    
    for (let i = 0; i < visits; i++) {
      const paymentAmount = avgPayment + Math.floor(Math.random() * 1000) - 500; // ±500 TL variation
      const date = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000);
      
      history.push({
        id: `P${i + 1}`,
        date: date.toISOString().split('T')[0],
        amount: Math.max(paymentAmount, 100), // Minimum 100 TL
        type: Math.random() > 0.1 ? 'income' : 'expense',
        description: Math.random() > 0.1 ? 'Muayene Ücreti' : 'İlaç Masrafı'
      });
    }
    
    return history.sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  // Add financial data to patients
  const patientsWithFinancialData = patients.map(patient => ({
    ...patient,
    financialData: generateFinancialData(patient)
  }));

  useEffect(() => {
    const filtered = patientsWithFinancialData.filter(patient =>
      `${patient.name} ${patient.surname}`.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPatients(filtered);
  }, [searchTerm, patients]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(amount);
  };

  const StatCard = ({ icon: Icon, title, value, subtitle, color = "blue", trend }) => (
    <div className="minimal-card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <div style={{ 
          backgroundColor: `var(--${color}-100)`, 
          color: `var(--${color}-600)`,
          padding: '8px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Icon size={20} />
        </div>
        {trend && (
          <div style={{ 
            color: trend > 0 ? '#10b981' : '#ef4444',
            fontSize: '14px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            {trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>
        {value}
      </div>
      <div style={{ fontSize: '14px', color: '#6b7280' }}>
        {title}
      </div>
      {subtitle && (
        <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>
          {subtitle}
        </div>
      )}
    </div>
  );

  const PatientCard = ({ patient }) => {
    const financial = patient.financialData;
    
    return (
      <div className="minimal-card" style={{ padding: '20px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '4px' }}>
              {patient.name} {patient.surname}
            </h3>
            <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>
              {patient.age} yaş • {patient.gender}
            </p>
            <p style={{ fontSize: '12px', color: '#9ca3af' }}>
              TC: {patient.tcNo}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '20px', fontWeight: '700', color: '#10b981' }}>
              {formatCurrency(financial.netProfit)}
            </div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>
              Net Kar
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Toplam Gelir</div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
              {formatCurrency(financial.totalIncome)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Toplam Gider</div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#ef4444' }}>
              {formatCurrency(financial.totalExpenses)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>Ziyaret Sayısı</div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: '#3b82f6' }}>
              {financial.visits}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="minimal-btn minimal-btn-primary"
            onClick={() => {
              setSelectedPatient(patient);
              setShowFinancialDetails(true);
            }}
            style={{ fontSize: '14px', flex: 1 }}
          >
            <Eye size={16} />
            Finansal Detaylar
          </button>
          <button 
            className="minimal-btn minimal-btn-secondary"
            style={{ fontSize: '14px' }}
          >
            <Download size={16} />
            Rapor İndir
          </button>
        </div>
      </div>
    );
  };

  const FinancialDetailsModal = () => {
    if (!selectedPatient || !showFinancialDetails) return null;

    const financial = selectedPatient.financialData;

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          maxWidth: '800px',
          width: '90%',
          maxHeight: '80vh',
          overflow: 'auto'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937' }}>
              {selectedPatient.name} {selectedPatient.surname} - Finansal Detaylar
            </h2>
            <button 
              onClick={() => setShowFinancialDetails(false)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                color: '#6b7280'
              }}
            >
              ×
            </button>
          </div>

          {/* Financial Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
            <StatCard 
              icon={DollarSign} 
              title="Toplam Gelir" 
              value={formatCurrency(financial.totalIncome)}
              color="green"
            />
            <StatCard 
              icon={TrendingDown} 
              title="Toplam Gider" 
              value={formatCurrency(financial.totalExpenses)}
              color="red"
            />
            <StatCard 
              icon={TrendingUp} 
              title="Net Kar" 
              value={formatCurrency(financial.netProfit)}
              color="blue"
            />
            <StatCard 
              icon={Calendar} 
              title="Ziyaret Sayısı" 
              value={financial.visits}
              color="purple"
            />
          </div>

          {/* Payment History */}
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
              Ödeme Geçmişi
            </h3>
            <div style={{ maxHeight: '300px', overflow: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <th style={{ textAlign: 'left', padding: '12px', fontSize: '14px', fontWeight: '600', color: '#6b7280' }}>
                      Tarih
                    </th>
                    <th style={{ textAlign: 'left', padding: '12px', fontSize: '14px', fontWeight: '600', color: '#6b7280' }}>
                      Açıklama
                    </th>
                    <th style={{ textAlign: 'right', padding: '12px', fontSize: '14px', fontWeight: '600', color: '#6b7280' }}>
                      Tutar
                    </th>
                    <th style={{ textAlign: 'center', padding: '12px', fontSize: '14px', fontWeight: '600', color: '#6b7280' }}>
                      Tip
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {financial.paymentHistory.map((payment) => (
                    <tr key={payment.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                      <td style={{ padding: '12px', fontSize: '14px', color: '#1f2937' }}>
                        {new Date(payment.date).toLocaleDateString('tr-TR')}
                      </td>
                      <td style={{ padding: '12px', fontSize: '14px', color: '#1f2937' }}>
                        {payment.description}
                      </td>
                      <td style={{ 
                        padding: '12px', 
                        fontSize: '14px', 
                        fontWeight: '600',
                        color: payment.type === 'income' ? '#10b981' : '#ef4444',
                        textAlign: 'right'
                      }}>
                        {payment.type === 'income' ? '+' : '-'}{formatCurrency(payment.amount)}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <span style={{
                          padding: '4px 8px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: '600',
                          backgroundColor: payment.type === 'income' ? '#dcfce7' : '#fef2f2',
                          color: payment.type === 'income' ? '#166534' : '#dc2626'
                        }}>
                          {payment.type === 'income' ? 'Gelir' : 'Gider'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Calculate totals
  const totalIncome = filteredPatients.reduce((sum, patient) => sum + patient.financialData.totalIncome, 0);
  const totalExpenses = filteredPatients.reduce((sum, patient) => sum + patient.financialData.totalExpenses, 0);
  const totalProfit = totalIncome - totalExpenses;
  const totalVisits = filteredPatients.reduce((sum, patient) => sum + patient.financialData.visits, 0);

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', marginBottom: '8px' }}>
          Hasta Yönetimi
        </h2>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Hastaların finansal verilerini görüntüleyin ve yönetin
        </p>
      </div>

      {/* Search and Filter */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search 
            size={20} 
            style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: '#6b7280'
            }} 
          />
          <input
            type="text"
            placeholder="Hasta ara (ad, soyad)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 12px 12px 44px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px',
              outline: 'none'
            }}
          />
        </div>
        <button className="minimal-btn minimal-btn-secondary" style={{ fontSize: '14px' }}>
          <Filter size={16} />
          Filtrele
        </button>
      </div>

      {/* Summary Stats */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px',
        marginBottom: '32px'
      }}>
        <StatCard 
          icon={Users} 
          title="Toplam Hasta" 
          value={filteredPatients.length}
          color="blue"
        />
        <StatCard 
          icon={DollarSign} 
          title="Toplam Gelir" 
          value={formatCurrency(totalIncome)}
          color="green"
        />
        <StatCard 
          icon={TrendingDown} 
          title="Toplam Gider" 
          value={formatCurrency(totalExpenses)}
          color="red"
        />
        <StatCard 
          icon={TrendingUp} 
          title="Net Kar" 
          value={formatCurrency(totalProfit)}
          color="purple"
        />
        <StatCard 
          icon={Calendar} 
          title="Toplam Ziyaret" 
          value={totalVisits}
          color="orange"
        />
      </div>

      {/* Patient List */}
      <div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
          Hasta Listesi ({filteredPatients.length} hasta)
        </h3>
        
        {filteredPatients.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px', 
            color: '#6b7280',
            backgroundColor: '#f9fafb',
            borderRadius: '8px'
          }}>
            <User size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
            <p>Hasta bulunamadı</p>
          </div>
        ) : (
          <div>
            {filteredPatients.map(patient => (
              <PatientCard key={patient.id} patient={patient} />
            ))}
          </div>
        )}
      </div>

      {/* Financial Details Modal */}
      <FinancialDetailsModal />
    </div>
  );
};

export default PatientManagement;