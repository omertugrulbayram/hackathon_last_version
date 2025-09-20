import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Activity, 
  Building, 
  Calendar, 
  TrendingUp, 
  AlertTriangle,
  UserCheck,
  Clock,
  DollarSign,
  FileText,
  Settings,
  BarChart3,
  Stethoscope
} from 'lucide-react';
import DoctorList from './manager/DoctorList';
import PatientManagement from './manager/PatientManagement';
import doctorsData from '../data/doctors.json';

const ManagerPanel = ({ patients, user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [doctors] = useState(doctorsData);
  const [showBedDetails, setShowBedDetails] = useState(false);
  const [showAppointmentDetails, setShowAppointmentDetails] = useState(false);
  const [showPendingApprovals, setShowPendingApprovals] = useState(false);
  const [showRevenueDetails, setShowRevenueDetails] = useState(false);
  const [showSystemSettings, setShowSystemSettings] = useState(false);
  const [showReports, setShowReports] = useState(false);
  const [showPersonnelManagement, setShowPersonnelManagement] = useState(false);
  const [personnelSection, setPersonnelSection] = useState('list'); // 'list', 'add', 'leave', 'performance'
  const [showReportDetail, setShowReportDetail] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showSummaryReport, setShowSummaryReport] = useState(false);
  const [generatedReport, setGeneratedReport] = useState(null);
  const [showGeneratedReport, setShowGeneratedReport] = useState(false);
  const [showAllActivities, setShowAllActivities] = useState(false);
  const [activityFilter, setActivityFilter] = useState('all');
  const [activitySearchTerm, setActivitySearchTerm] = useState('');

  // Rapor oluşturma fonksiyonu
  const generateSummaryReport = () => {
    const reportData = {
      id: Date.now(),
      title: 'Kapsamlı Hastane Özet Raporu',
      generatedAt: new Date().toLocaleString('tr-TR'),
      period: 'Bu Ay',
      department: 'Tüm Departmanlar',
      format: 'PDF',
      
      // Ana metrikler
      summary: {
        totalPatients: 2847,
        activeDoctors: 156,
        bedOccupancy: 86,
        monthlyRevenue: 125000,
        totalAppointments: 2156,
        satisfactionRate: 98.2,
        averageWaitingTime: 15,
        systemUptime: 98.5
      },
      
      // Detaylı veriler
      details: {
        patientStats: {
          newPatients: 234,
          dischargedPatients: 198,
          currentInpatients: 387,
          emergencyCases: 45
        },
        doctorPerformance: {
          averageRating: 4.8,
          totalConsultations: 2156,
          averageConsultationTime: 25,
          topPerformer: 'Dr. Ahmet Yılmaz'
        },
        financialData: {
          totalRevenue: 125000,
          totalExpenses: 85000,
          netProfit: 40000,
          profitMargin: 32
        },
        operationalMetrics: {
          bedUtilization: 86,
          averageStay: 3.2,
          appointmentCompletion: 75.7,
          cancellationRate: 16.1
        }
      },
      
      // Grafik verileri
      charts: {
        dailyAppointments: [45, 52, 38, 61, 55, 48, 42],
        revenueTrend: [85000, 92000, 88000, 105000, 98000, 112000, 125000],
        bedOccupancy: [82, 85, 88, 86, 89, 87, 86],
        departmentPerformance: [
          { name: 'Kardiyoloji', value: 95, color: '#ef4444' },
          { name: 'Nöroloji', value: 88, color: '#3b82f6' },
          { name: 'Ortopedi', value: 92, color: '#8b5cf6' },
          { name: 'Dermatoloji', value: 78, color: '#10b981' },
          { name: 'Gastroenteroloji', value: 85, color: '#f59e0b' }
        ]
      }
    };
    
    setGeneratedReport(reportData);
    setShowSummaryReport(false);
    setShowGeneratedReport(true);
  };

  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 12,
    totalBeds: 150,
    occupiedBeds: 89,
    todayAppointments: 45,
    pendingApprovals: 8,
    revenue: 125000,
    expenses: 98000
  });

  const [recentActivities, setRecentActivities] = useState([
    {
      id: 1,
      type: 'appointment',
      message: 'Dr. Mehmet Kaya - 15 randevu tamamlandı',
      time: '2 saat önce',
      priority: 'normal',
      department: 'Kardiyoloji',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
    },
    {
      id: 2,
      type: 'alert',
      message: 'Acil serviste yatak kapasitesi %95',
      time: '30 dakika önce',
      priority: 'high',
      department: 'Acil Servis',
      timestamp: new Date(Date.now() - 30 * 60 * 1000)
    },
    {
      id: 3,
      type: 'approval',
      message: 'Yeni ekipman satın alma onayı bekliyor',
      time: '1 saat önce',
      priority: 'medium',
      department: 'Yönetim',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000)
    },
    {
      id: 4,
      type: 'revenue',
      message: 'Günlük gelir hedefi %110 gerçekleşti',
      time: '4 saat önce',
      priority: 'normal',
      department: 'Muhasebe',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000)
    }
  ]);

  // Tüm aktiviteler - daha kapsamlı liste
  const [allActivities, setAllActivities] = useState([
    ...recentActivities,
    {
      id: 5,
      type: 'patient',
      message: 'Yeni hasta kaydı: Ahmet Yılmaz',
      time: '6 saat önce',
      priority: 'normal',
      department: 'Kayıt',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000)
    },
    {
      id: 6,
      type: 'surgery',
      message: 'Kalp ameliyatı başarıyla tamamlandı',
      time: '8 saat önce',
      priority: 'high',
      department: 'Kardiyoloji',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000)
    },
    {
      id: 7,
      type: 'lab',
      message: 'Laboratuvar sonuçları hazır: 25 test',
      time: '10 saat önce',
      priority: 'normal',
      department: 'Laboratuvar',
      timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000)
    },
    {
      id: 8,
      type: 'discharge',
      message: 'Hasta taburcu edildi: Fatma Demir',
      time: '12 saat önce',
      priority: 'normal',
      department: 'Genel Cerrahi',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000)
    },
    {
      id: 9,
      type: 'emergency',
      message: 'Acil müdahale: Trafik kazası vakası',
      time: '1 gün önce',
      priority: 'high',
      department: 'Acil Servis',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000)
    },
    {
      id: 10,
      type: 'maintenance',
      message: 'MR cihazı bakımı tamamlandı',
      time: '1 gün önce',
      priority: 'medium',
      department: 'Teknik Servis',
      timestamp: new Date(Date.now() - 25 * 60 * 60 * 1000)
    },
    {
      id: 11,
      type: 'training',
      message: 'Personel eğitimi: Yeni protokoller',
      time: '2 gün önce',
      priority: 'normal',
      department: 'İnsan Kaynakları',
      timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000)
    },
    {
      id: 12,
      type: 'inventory',
      message: 'İlaç stoku güncellendi',
      time: '2 gün önce',
      priority: 'normal',
      department: 'Eczane',
      timestamp: new Date(Date.now() - 50 * 60 * 60 * 1000)
    },
    {
      id: 13,
      type: 'appointment',
      message: 'Dr. Ayşe Özkan - 8 randevu tamamlandı',
      time: '3 gün önce',
      priority: 'normal',
      department: 'Nöroloji',
      timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000)
    },
    {
      id: 14,
      type: 'alert',
      message: 'Güç kesintisi uyarısı',
      time: '3 gün önce',
      priority: 'high',
      department: 'Teknik Servis',
      timestamp: new Date(Date.now() - 75 * 60 * 60 * 1000)
    },
    {
      id: 15,
      type: 'revenue',
      message: 'Haftalık gelir raporu hazırlandı',
      time: '4 gün önce',
      priority: 'normal',
      department: 'Muhasebe',
      timestamp: new Date(Date.now() - 96 * 60 * 60 * 1000)
    }
  ]);

  useEffect(() => {
    if (patients) {
      setStats(prev => ({
        ...prev,
        totalPatients: patients.length,
        totalDoctors: doctors.length
      }));
    }
  }, [patients, doctors]);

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
            fontWeight: '600'
          }}>
            {trend > 0 ? '+' : ''}{trend}%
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

  const getIconAndColor = (type) => {
    switch (type) {
      case 'appointment':
        return { icon: Calendar, color: '#3b82f6' };
      case 'alert':
        return { icon: AlertTriangle, color: '#ef4444' };
      case 'approval':
        return { icon: FileText, color: '#f59e0b' };
      case 'revenue':
        return { icon: TrendingUp, color: '#10b981' };
      case 'patient':
        return { icon: Users, color: '#8b5cf6' };
      case 'surgery':
        return { icon: Stethoscope, color: '#dc2626' };
      case 'lab':
        return { icon: FileText, color: '#059669' };
      case 'discharge':
        return { icon: UserCheck, color: '#16a34a' };
      case 'emergency':
        return { icon: AlertTriangle, color: '#dc2626' };
      case 'maintenance':
        return { icon: Settings, color: '#6b7280' };
      case 'training':
        return { icon: Users, color: '#7c3aed' };
      case 'inventory':
        return { icon: Building, color: '#ea580c' };
      default:
        return { icon: Activity, color: '#6b7280' };
    }
  };

  const ActivityItem = ({ activity }) => {

    const { icon: Icon, color } = getIconAndColor(activity.type);

    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        padding: '12px 0',
        borderBottom: '1px solid #f3f4f6'
      }}>
        <div style={{ 
          backgroundColor: `${color}20`, 
          color: color,
          padding: '6px',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Icon size={16} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '14px', fontWeight: '500', color: '#1f2937' }}>
            {activity.message}
          </div>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            {activity.time}
          </div>
        </div>
        {activity.priority === 'high' && (
          <div style={{ 
            backgroundColor: '#fef2f2',
            color: '#dc2626',
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '11px',
            fontWeight: '600'
          }}>
            ACİL
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="minimal-container" style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#1f2937', marginBottom: '8px' }}>
          Hastane Yönetici Paneli
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px', marginBottom: '20px' }}>
          Hoş geldiniz, {user.name} • {user.title}
        </p>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid #e5e7eb' }}>
          <button
            className={`minimal-btn ${activeTab === 'dashboard' ? 'minimal-btn-primary' : 'minimal-btn-secondary'}`}
            onClick={() => setActiveTab('dashboard')}
            style={{ 
              borderRadius: '8px 8px 0 0',
              border: 'none',
              borderBottom: activeTab === 'dashboard' ? '2px solid #3b82f6' : '2px solid transparent'
            }}
          >
            <BarChart3 size={16} />
            Dashboard
          </button>
          <button
            className={`minimal-btn ${activeTab === 'doctors' ? 'minimal-btn-primary' : 'minimal-btn-secondary'}`}
            onClick={() => setActiveTab('doctors')}
            style={{ 
              borderRadius: '8px 8px 0 0',
              border: 'none',
              borderBottom: activeTab === 'doctors' ? '2px solid #3b82f6' : '2px solid transparent'
            }}
          >
            <Stethoscope size={16} />
            Doktorlar
          </button>
          <button
            className={`minimal-btn ${activeTab === 'patients' ? 'minimal-btn-primary' : 'minimal-btn-secondary'}`}
            onClick={() => setActiveTab('patients')}
            style={{ 
              borderRadius: '8px 8px 0 0',
              border: 'none',
              borderBottom: activeTab === 'patients' ? '2px solid #3b82f6' : '2px solid transparent'
            }}
          >
            <Users size={16} />
            Hastalar
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'dashboard' && (
        <>
          {/* Stats Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '20px',
            marginBottom: '32px'
          }}>
        <StatCard 
          icon={Users} 
          title="Toplam Hasta" 
          value={stats.totalPatients}
          color="blue"
          trend={12}
        />
        <StatCard 
          icon={UserCheck} 
          title="Aktif Doktor" 
          value={stats.totalDoctors}
          color="green"
          trend={5}
        />
        <div 
          onClick={() => setShowBedDetails(true)}
          style={{ 
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
            ':hover': {
              transform: 'translateY(-2px)'
            }
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <StatCard 
            icon={Building} 
            title="Yatak Doluluk" 
            value={`${stats.occupiedBeds}/${stats.totalBeds}`}
            subtitle={`%${Math.round((stats.occupiedBeds / stats.totalBeds) * 100)} doluluk`}
            color="orange"
            trend={-3}
          />
        </div>
        <div 
          onClick={() => setShowAppointmentDetails(true)}
          style={{ 
            cursor: 'pointer',
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <StatCard 
            icon={Calendar} 
            title="Bugünkü Randevular" 
            value={stats.todayAppointments}
            color="purple"
            trend={8}
          />
        </div>
        <div 
          onClick={() => setShowRevenueDetails(true)}
          style={{ 
            cursor: 'pointer',
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <StatCard 
            icon={DollarSign} 
            title="Aylık Gelir" 
            value={`₺${stats.revenue.toLocaleString()}`}
            subtitle="Hedefin %110'u"
            color="green"
            trend={15}
          />
        </div>
        <div 
          onClick={() => setShowPendingApprovals(true)}
          style={{ 
            cursor: 'pointer',
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <StatCard 
            icon={FileText} 
            title="Bekleyen Onaylar" 
            value={stats.pendingApprovals}
            color="red"
          />
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        
        {/* Performance Chart Area */}
        <div className="minimal-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <BarChart3 size={24} color="#3b82f6" />
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937' }}>
              Performans Özeti
            </h3>
          </div>
          
          {/* Simple performance indicators */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '8px' }}>
                Hasta Memnuniyeti
              </h4>
              <div style={{ 
                backgroundColor: '#f3f4f6', 
                borderRadius: '8px', 
                padding: '4px',
                marginBottom: '4px'
              }}>
                <div style={{ 
                  backgroundColor: '#10b981', 
                  width: '87%', 
                  height: '8px', 
                  borderRadius: '4px' 
                }}></div>
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>87% Memnun</div>
            </div>
            
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '8px' }}>
                Operasyonel Verimlilik
              </h4>
              <div style={{ 
                backgroundColor: '#f3f4f6', 
                borderRadius: '8px', 
                padding: '4px',
                marginBottom: '4px'
              }}>
                <div style={{ 
                  backgroundColor: '#3b82f6', 
                  width: '92%', 
                  height: '8px', 
                  borderRadius: '4px' 
                }}></div>
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>92% Verimli</div>
            </div>
            
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '8px' }}>
                Maliyet Optimizasyonu
              </h4>
              <div style={{ 
                backgroundColor: '#f3f4f6', 
                borderRadius: '8px', 
                padding: '4px',
                marginBottom: '4px'
              }}>
                <div style={{ 
                  backgroundColor: '#f59e0b', 
                  width: '78%', 
                  height: '8px', 
                  borderRadius: '4px' 
                }}></div>
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>78% Optimizasyon</div>
            </div>
            
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '8px' }}>
                Personel Verimliliği
              </h4>
              <div style={{ 
                backgroundColor: '#f3f4f6', 
                borderRadius: '8px', 
                padding: '4px',
                marginBottom: '4px'
              }}>
                <div style={{ 
                  backgroundColor: '#8b5cf6', 
                  width: '85%', 
                  height: '8px', 
                  borderRadius: '4px' 
                }}></div>
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>85% Verimli</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #f3f4f6' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
              Hızlı İşlemler
            </h4>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button 
                className="minimal-btn minimal-btn-secondary" 
                style={{ fontSize: '14px' }}
                onClick={() => setShowSystemSettings(true)}
              >
                <Settings size={16} />
                Sistem Ayarları
              </button>
              <button 
                className="minimal-btn minimal-btn-secondary" 
                style={{ fontSize: '14px' }}
                onClick={() => setShowReports(true)}
              >
                <FileText size={16} />
                Raporlar
              </button>
              <button 
                className="minimal-btn minimal-btn-success" 
                style={{ fontSize: '14px' }}
                onClick={() => setShowSummaryReport(true)}
              >
                <BarChart3 size={16} />
                Özet Rapor Oluştur
              </button>
              <button 
                className="minimal-btn minimal-btn-secondary" 
                style={{ fontSize: '14px' }}
                onClick={() => setShowPersonnelManagement(true)}
              >
                <Users size={16} />
                Personel Yönetimi
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="minimal-card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <Activity size={24} color="#3b82f6" />
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937' }}>
              Son Aktiviteler
            </h3>
          </div>
          
          <div>
            {recentActivities.map(activity => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>

          <button 
            className="minimal-btn minimal-btn-secondary" 
            style={{ width: '100%', marginTop: '16px', fontSize: '14px' }}
            onClick={() => setShowAllActivities(true)}
          >
            Tüm Aktiviteleri Görüntüle
          </button>
        </div>
      </div>
        </>
      )}

      {activeTab === 'doctors' && (
        <DoctorList 
          doctors={doctors} 
          onDoctorsUpdate={(newDoctors) => {
            // Güncellenmiş doktor listesini kaydet
            console.log('Doktorlar güncellendi:', newDoctors);
          }} 
        />
      )}

      {activeTab === 'patients' && (
        <PatientManagement 
          patients={patients} 
          onPatientsUpdate={(newPatients) => {
            // Güncellenmiş hasta listesini kaydet
            console.log('Hastalar güncellendi:', newPatients);
          }} 
        />
      )}

      {/* Yatak Detayları Modal */}
      {showBedDetails && (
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
            maxWidth: '900px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                <Building size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Yatak Doluluk Detayları
              </h2>
              <button 
                onClick={() => setShowBedDetails(false)}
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

            {/* Genel Özet */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '16px', 
              marginBottom: '24px' 
            }}>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>
                  {stats.totalBeds}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Yatak</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>
                  {stats.occupiedBeds}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Dolu Yatak</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>
                  {stats.totalBeds - stats.occupiedBeds}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Boş Yatak</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>
                  %{Math.round((stats.occupiedBeds / stats.totalBeds) * 100)}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Doluluk Oranı</div>
              </div>
            </div>

            {/* Departman Bazında Yatak Dağılımı */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Departman Bazında Yatak Dağılımı
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {[
                  { department: 'Acil Servis', total: 20, occupied: 18, color: '#ef4444' },
                  { department: 'Kardiyoloji', total: 15, occupied: 12, color: '#3b82f6' },
                  { department: 'Nöroloji', total: 12, occupied: 10, color: '#8b5cf6' },
                  { department: 'Dahiliye', total: 25, occupied: 20, color: '#10b981' },
                  { department: 'Ortopedi', total: 18, occupied: 15, color: '#f59e0b' },
                  { department: 'Jinekoloji', total: 10, occupied: 8, color: '#ec4899' },
                  { department: 'Çocuk Hastalıkları', total: 15, occupied: 12, color: '#06b6d4' },
                  { department: 'Göğüs Hastalıkları', total: 8, occupied: 6, color: '#84cc16' },
                  { department: 'Üroloji', total: 6, occupied: 4, color: '#f97316' },
                  { department: 'Göz Hastalıkları', total: 5, occupied: 3, color: '#6366f1' },
                  { department: 'KBB', total: 4, occupied: 2, color: '#a855f7' },
                  { department: 'Dermatoloji', total: 3, occupied: 1, color: '#14b8a6' }
                ].map((dept, index) => {
                  const occupancyRate = Math.round((dept.occupied / dept.total) * 100);
                  return (
                    <div key={index} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '12px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <div style={{ 
                        width: '12px', 
                        height: '12px', 
                        backgroundColor: dept.color, 
                        borderRadius: '50%', 
                        marginRight: '12px' 
                      }}></div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '14px', fontWeight: '500', color: '#1f2937' }}>
                          {dept.department}
                        </div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {dept.occupied}/{dept.total} yatak dolu
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '16px', fontWeight: '600', color: dept.color }}>
                          %{occupancyRate}
                        </div>
                        <div style={{ 
                          width: '60px', 
                          height: '4px', 
                          backgroundColor: '#e5e7eb', 
                          borderRadius: '2px',
                          marginTop: '4px'
                        }}>
                          <div style={{ 
                            width: `${occupancyRate}%`, 
                            height: '100%', 
                            backgroundColor: dept.color, 
                            borderRadius: '2px' 
                          }}></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Yatak Durumu Grafiği */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Yatak Durumu Özeti
              </h3>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                padding: '20px',
                backgroundColor: '#f8fafc',
                borderRadius: '8px'
              }}>
                <div style={{ position: 'relative', width: '200px', height: '200px' }}>
                  {/* Daire Grafik */}
                  <svg width="200" height="200" style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="20"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="20"
                      strokeDasharray={`${2 * Math.PI * 80 * (stats.occupiedBeds / stats.totalBeds)} ${2 * Math.PI * 80}`}
                      strokeDashoffset="0"
                    />
                  </svg>
                  <div style={{ 
                    position: 'absolute', 
                    top: '50%', 
                    left: '50%', 
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937' }}>
                      %{Math.round((stats.occupiedBeds / stats.totalBeds) * 100)}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>Doluluk</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Son Güncelleme */}
            <div style={{ 
              textAlign: 'center', 
              padding: '12px', 
              backgroundColor: '#f3f4f6', 
              borderRadius: '8px',
              fontSize: '12px',
              color: '#6b7280'
            }}>
              Son güncelleme: {new Date().toLocaleString('tr-TR')}
            </div>
          </div>
        </div>
      )}

      {/* Randevu Detayları Modal */}
      {showAppointmentDetails && (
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
            maxWidth: '1000px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                <Calendar size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Bugünkü Randevular Detayları
              </h2>
              <button 
                onClick={() => setShowAppointmentDetails(false)}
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

            {/* Genel Özet */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '16px', 
              marginBottom: '24px' 
            }}>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>
                  {stats.todayAppointments}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Randevu</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>
                  {Math.floor(stats.todayAppointments * 0.7)}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Tamamlanan</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>
                  {Math.floor(stats.todayAppointments * 0.2)}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Bekleyen</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#ef4444', marginBottom: '4px' }}>
                  {Math.floor(stats.todayAppointments * 0.1)}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>İptal Edilen</div>
              </div>
            </div>

            {/* Randevu Listesi */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Bugünkü Randevu Listesi
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {[
                  { id: 'A001', patient: 'Ahmet Yılmaz', doctor: 'Dr. Mehmet Kaya', department: 'Kardiyoloji', time: '09:00', status: 'Tamamlandı', priority: 'Normal' },
                  { id: 'A002', patient: 'Fatma Kaya', doctor: 'Dr. Ayşe Demir', department: 'Dahiliye', time: '09:30', status: 'Bekliyor', priority: 'Yüksek' },
                  { id: 'A003', patient: 'Mehmet Özkan', doctor: 'Dr. Zeynep Ak', department: 'Nöroloji', time: '10:00', status: 'Bekliyor', priority: 'Normal' },
                  { id: 'A004', patient: 'Ayşe Demir', doctor: 'Dr. Can Yılmaz', department: 'Endokrinoloji', time: '10:30', status: 'Tamamlandı', priority: 'Normal' },
                  { id: 'A005', patient: 'Mustafa Şen', doctor: 'Dr. Selma Yıldız', department: 'Göğüs Hastalıkları', time: '11:00', status: 'Bekliyor', priority: 'Normal' },
                  { id: 'A006', patient: 'Zeynep Ak', doctor: 'Dr. Burak Kılıç', department: 'Üroloji', time: '11:30', status: 'İptal Edildi', priority: 'Normal' },
                  { id: 'A007', patient: 'Elif Şen', doctor: 'Dr. Gül Yılmaz', department: 'Jinekoloji', time: '14:00', status: 'Bekliyor', priority: 'Yüksek' },
                  { id: 'A008', patient: 'Ali Veli', doctor: 'Dr. Murat Ak', department: 'Ortopedi', time: '14:30', status: 'Bekliyor', priority: 'Normal' },
                  { id: 'A009', patient: 'Sibel Korkmaz', doctor: 'Dr. Hasan Yıldırım', department: 'Göz Hastalıkları', time: '15:00', status: 'Tamamlandı', priority: 'Normal' },
                  { id: 'A010', patient: 'Emre Özkan', doctor: 'Dr. Sibel Korkmaz', department: 'Dermatoloji', time: '15:30', status: 'Bekliyor', priority: 'Normal' },
                  { id: 'A011', patient: 'Gül Yılmaz', doctor: 'Dr. Fatma Özkan', department: 'KBB', time: '16:00', status: 'Bekliyor', priority: 'Normal' },
                  { id: 'A012', patient: 'Murat Ak', doctor: 'Dr. Elif Şen', department: 'Psikiyatri', time: '16:30', status: 'Bekliyor', priority: 'Normal' }
                ].map((appointment, index) => {
                  const getStatusColor = (status) => {
                    switch (status) {
                      case 'Tamamlandı': return '#10b981';
                      case 'Bekliyor': return '#3b82f6';
                      case 'İptal Edildi': return '#ef4444';
                      default: return '#6b7280';
                    }
                  };

                  const getPriorityColor = (priority) => {
                    switch (priority) {
                      case 'Yüksek': return '#ef4444';
                      case 'Normal': return '#6b7280';
                      default: return '#6b7280';
                    }
                  };

                  return (
                    <div key={index} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '16px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f1f5f9';
                      e.currentTarget.style.borderColor = '#cbd5e1';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                      e.currentTarget.style.borderColor = '#e5e7eb';
                    }}>
                      <div style={{ 
                        width: '12px', 
                        height: '12px', 
                        backgroundColor: getStatusColor(appointment.status), 
                        borderRadius: '50%', 
                        marginRight: '16px',
                        flexShrink: 0
                      }}></div>
                      
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                          <div>
                            <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '2px' }}>
                              {appointment.patient}
                            </div>
                            <div style={{ fontSize: '14px', color: '#6b7280' }}>
                              {appointment.doctor} • {appointment.department}
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '18px', fontWeight: '700', color: '#1f2937', marginBottom: '2px' }}>
                              {appointment.time}
                            </div>
                            <div style={{ fontSize: '12px', color: '#6b7280' }}>
                              Randevu ID: {appointment.id}
                            </div>
                          </div>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ display: 'flex', gap: '12px' }}>
                            <span style={{
                              padding: '4px 8px',
                              borderRadius: '12px',
                              fontSize: '12px',
                              fontWeight: '600',
                              backgroundColor: getStatusColor(appointment.status) + '20',
                              color: getStatusColor(appointment.status)
                            }}>
                              {appointment.status}
                            </span>
                            <span style={{
                              padding: '4px 8px',
                              borderRadius: '12px',
                              fontSize: '12px',
                              fontWeight: '600',
                              backgroundColor: getPriorityColor(appointment.priority) + '20',
                              color: getPriorityColor(appointment.priority)
                            }}>
                              {appointment.priority} Öncelik
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Departman Bazında Randevu Dağılımı */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Departman Bazında Randevu Dağılımı
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                {[
                  { department: 'Kardiyoloji', appointments: 3, completed: 2, color: '#3b82f6' },
                  { department: 'Dahiliye', appointments: 2, completed: 1, color: '#10b981' },
                  { department: 'Nöroloji', appointments: 1, completed: 0, color: '#8b5cf6' },
                  { department: 'Endokrinoloji', appointments: 1, completed: 1, color: '#f59e0b' },
                  { department: 'Göğüs Hastalıkları', appointments: 1, completed: 0, color: '#06b6d4' },
                  { department: 'Üroloji', appointments: 1, completed: 0, color: '#ef4444' },
                  { department: 'Jinekoloji', appointments: 1, completed: 0, color: '#ec4899' },
                  { department: 'Ortopedi', appointments: 1, completed: 0, color: '#84cc16' },
                  { department: 'Göz Hastalıkları', appointments: 1, completed: 1, color: '#6366f1' },
                  { department: 'Dermatoloji', appointments: 1, completed: 0, color: '#a855f7' },
                  { department: 'KBB', appointments: 1, completed: 0, color: '#14b8a6' },
                  { department: 'Psikiyatri', appointments: 1, completed: 0, color: '#f97316' }
                ].map((dept, index) => {
                  const completionRate = Math.round((dept.completed / dept.appointments) * 100);
                  return (
                    <div key={index} style={{ 
                      padding: '16px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                          {dept.department}
                        </div>
                        <div style={{ 
                          width: '8px', 
                          height: '8px', 
                          backgroundColor: dept.color, 
                          borderRadius: '50%' 
                        }}></div>
                      </div>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: dept.color, marginBottom: '4px' }}>
                        {dept.appointments} randevu
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                        {dept.completed} tamamlandı
                      </div>
                      <div style={{ 
                        width: '100%', 
                        height: '4px', 
                        backgroundColor: '#e5e7eb', 
                        borderRadius: '2px',
                        overflow: 'hidden'
                      }}>
                        <div style={{ 
                          width: `${completionRate}%`, 
                          height: '100%', 
                          backgroundColor: dept.color, 
                          borderRadius: '2px',
                          transition: 'width 0.3s ease'
                        }}></div>
                      </div>
                      <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '4px', textAlign: 'right' }}>
                        %{completionRate} tamamlandı
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Son Güncelleme */}
            <div style={{ 
              textAlign: 'center', 
              padding: '12px', 
              backgroundColor: '#f3f4f6', 
              borderRadius: '8px',
              fontSize: '12px',
              color: '#6b7280'
            }}>
              Son güncelleme: {new Date().toLocaleString('tr-TR')}
            </div>
          </div>
        </div>
      )}

      {/* Bekleyen Onaylar Detayları Modal */}
      {showPendingApprovals && (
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
            maxWidth: '1000px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                <FileText size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Bekleyen Onaylar Detayları
              </h2>
              <button 
                onClick={() => setShowPendingApprovals(false)}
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

            {/* Genel Özet */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '16px', 
              marginBottom: '24px' 
            }}>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>
                  {stats.pendingApprovals}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Bekleyen</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#ef4444', marginBottom: '4px' }}>
                  {Math.floor(stats.pendingApprovals * 0.4)}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Acil Onaylar</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>
                  {Math.floor(stats.pendingApprovals * 0.4)}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Orta Öncelik</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>
                  {Math.floor(stats.pendingApprovals * 0.2)}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Düşük Öncelik</div>
              </div>
            </div>

            {/* Onay Listesi */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Bekleyen Onay Listesi
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {[
                  { 
                    id: 'AP001', 
                    title: 'Yeni Ekipman Satın Alma', 
                    department: 'Teknik Servis', 
                    requester: 'Dr. Mehmet Kaya', 
                    amount: '₺125,000', 
                    priority: 'Acil', 
                    date: '2023-12-15', 
                    description: 'Kardiyoloji bölümü için yeni EKG cihazı satın alınması',
                    status: 'Bekliyor'
                  },
                  { 
                    id: 'AP002', 
                    title: 'Personel İzin Onayı', 
                    department: 'İnsan Kaynakları', 
                    requester: 'Ayşe Demir', 
                    amount: '-', 
                    priority: 'Orta', 
                    date: '2023-12-14', 
                    description: 'Hemşire Fatma Kaya için 15 günlük yıllık izin onayı',
                    status: 'Bekliyor'
                  },
                  { 
                    id: 'AP003', 
                    title: 'Hastane Tadilatı', 
                    department: 'Genel Müdürlük', 
                    requester: 'Murat Ak', 
                    amount: '₺85,000', 
                    priority: 'Acil', 
                    date: '2023-12-13', 
                    description: 'Acil servis bölümünde güvenlik kamerası kurulumu',
                    status: 'Bekliyor'
                  },
                  { 
                    id: 'AP004', 
                    title: 'İlaç Temini', 
                    department: 'Eczane', 
                    requester: 'Dr. Zeynep Ak', 
                    amount: '₺45,000', 
                    priority: 'Orta', 
                    date: '2023-12-12', 
                    description: 'Kritik ilaçların acil temini için bütçe onayı',
                    status: 'Bekliyor'
                  },
                  { 
                    id: 'AP005', 
                    title: 'Eğitim Programı', 
                    department: 'Eğitim', 
                    requester: 'Dr. Selma Yıldız', 
                    amount: '₺25,000', 
                    priority: 'Düşük', 
                    date: '2023-12-11', 
                    description: 'Personel için ileri düzey tıbbi eğitim programı',
                    status: 'Bekliyor'
                  },
                  { 
                    id: 'AP006', 
                    title: 'Yazılım Lisansı', 
                    department: 'Bilgi İşlem', 
                    requester: 'Burak Kılıç', 
                    amount: '₺35,000', 
                    priority: 'Orta', 
                    date: '2023-12-10', 
                    description: 'Hasta takip sistemi için yıllık yazılım lisansı yenileme',
                    status: 'Bekliyor'
                  },
                  { 
                    id: 'AP007', 
                    title: 'Güvenlik Güncellemesi', 
                    department: 'Güvenlik', 
                    requester: 'Ali Veli', 
                    amount: '₺15,000', 
                    priority: 'Acil', 
                    date: '2023-12-09', 
                    description: 'Hastane güvenlik sistemlerinin güncellenmesi',
                    status: 'Bekliyor'
                  },
                  { 
                    id: 'AP008', 
                    title: 'Temizlik Hizmeti', 
                    department: 'Temizlik', 
                    requester: 'Gül Yılmaz', 
                    amount: '₺8,000', 
                    priority: 'Düşük', 
                    date: '2023-12-08', 
                    description: 'Ek temizlik personeli istihdamı için onay',
                    status: 'Bekliyor'
                  }
                ].map((approval, index) => {
                  const getPriorityColor = (priority) => {
                    switch (priority) {
                      case 'Acil': return '#ef4444';
                      case 'Orta': return '#f59e0b';
                      case 'Düşük': return '#3b82f6';
                      default: return '#6b7280';
                    }
                  };

                  const getPriorityBgColor = (priority) => {
                    switch (priority) {
                      case 'Acil': return '#fef2f2';
                      case 'Orta': return '#fffbeb';
                      case 'Düşük': return '#eff6ff';
                      default: return '#f3f4f6';
                    }
                  };

                  return (
                    <div key={index} style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f1f5f9';
                      e.currentTarget.style.borderColor = '#cbd5e1';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                      e.currentTarget.style.borderColor = '#e5e7eb';
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                            <h4 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                              {approval.title}
                            </h4>
                            <span style={{
                              padding: '4px 8px',
                              borderRadius: '12px',
                              fontSize: '12px',
                              fontWeight: '600',
                              backgroundColor: getPriorityBgColor(approval.priority),
                              color: getPriorityColor(approval.priority),
                              border: `1px solid ${getPriorityColor(approval.priority)}20`
                            }}>
                              {approval.priority} Öncelik
                            </span>
                          </div>
                          <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>
                            <strong>Departman:</strong> {approval.department} • <strong>Talep Eden:</strong> {approval.requester}
                          </div>
                          <div style={{ fontSize: '14px', color: '#374151', lineHeight: '1.5' }}>
                            {approval.description}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right', marginLeft: '16px' }}>
                          <div style={{ fontSize: '20px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>
                            {approval.amount}
                          </div>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                            {new Date(approval.date).toLocaleDateString('tr-TR')}
                          </div>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>
                            ID: {approval.id}
                          </div>
                        </div>
                      </div>
                      
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        paddingTop: '12px',
                        borderTop: '1px solid #e5e7eb'
                      }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button 
                            style={{
                              padding: '8px 16px',
                              backgroundColor: '#10b981',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              fontSize: '14px',
                              fontWeight: '500',
                              cursor: 'pointer',
                              transition: 'background-color 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#059669'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#10b981'}
                          >
                            ✓ Onayla
                          </button>
                          <button 
                            style={{
                              padding: '8px 16px',
                              backgroundColor: '#ef4444',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              fontSize: '14px',
                              fontWeight: '500',
                              cursor: 'pointer',
                              transition: 'background-color 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#dc2626'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#ef4444'}
                          >
                            ✗ Reddet
                          </button>
                          <button 
                            style={{
                              padding: '8px 16px',
                              backgroundColor: '#6b7280',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              fontSize: '14px',
                              fontWeight: '500',
                              cursor: 'pointer',
                              transition: 'background-color 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#4b5563'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#6b7280'}
                          >
                            👁️ Detay
                          </button>
                        </div>
                        <div style={{ 
                          fontSize: '12px', 
                          color: '#6b7280',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          <Clock size={14} />
                          {Math.floor(Math.random() * 5) + 1} gün önce
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Onay İstatistikleri */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Onay İstatistikleri
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                <div style={{ 
                  padding: '16px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
                    Ortalama Onay Süresi
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>
                    2.3 gün
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>
                    Son 30 gün ortalaması
                  </div>
                </div>
                
                <div style={{ 
                  padding: '16px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
                    Onay Oranı
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>
                    %87
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>
                    Bu ay onaylanan oran
                  </div>
                </div>
                
                <div style={{ 
                  padding: '16px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
                    Toplam Bütçe
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>
                    ₺338,000
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>
                    Bekleyen onaylar toplamı
                  </div>
                </div>
              </div>
            </div>

            {/* Son Güncelleme */}
            <div style={{ 
              textAlign: 'center', 
              padding: '12px', 
              backgroundColor: '#f3f4f6', 
              borderRadius: '8px',
              fontSize: '12px',
              color: '#6b7280'
            }}>
              Son güncelleme: {new Date().toLocaleString('tr-TR')}
            </div>
          </div>
        </div>
      )}

      {/* Aylık Gelir Detayları Modal */}
      {showRevenueDetails && (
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
            maxWidth: '1200px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                <DollarSign size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Aylık Gelir Detayları
              </h2>
              <button 
                onClick={() => setShowRevenueDetails(false)}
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

            {/* Genel Özet */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '16px', 
              marginBottom: '24px' 
            }}>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>
                  ₺{stats.revenue.toLocaleString()}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Gelir</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>
                  ₺{(stats.revenue * 0.6).toLocaleString()}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Muayene Geliri</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>
                  ₺{(stats.revenue * 0.25).toLocaleString()}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Acil Servis</div>
              </div>
              <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>
                  ₺{(stats.revenue * 0.15).toLocaleString()}
                </div>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>Diğer Hizmetler</div>
              </div>
            </div>

            {/* Gelir Dağılımı Grafiği */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Gelir Dağılımı
              </h3>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                padding: '20px',
                backgroundColor: '#f8fafc',
                borderRadius: '8px'
              }}>
                <div style={{ position: 'relative', width: '300px', height: '300px' }}>
                  {/* Daire Grafik */}
                  <svg width="300" height="300" style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                      cx="150"
                      cy="150"
                      r="120"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="20"
                    />
                    <circle
                      cx="150"
                      cy="150"
                      r="120"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="20"
                      strokeDasharray={`${2 * Math.PI * 120 * 0.6} ${2 * Math.PI * 120}`}
                      strokeDashoffset="0"
                    />
                    <circle
                      cx="150"
                      cy="150"
                      r="120"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="20"
                      strokeDasharray={`${2 * Math.PI * 120 * 0.25} ${2 * Math.PI * 120}`}
                      strokeDashoffset={`-${2 * Math.PI * 120 * 0.6}`}
                    />
                    <circle
                      cx="150"
                      cy="150"
                      r="120"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="20"
                      strokeDasharray={`${2 * Math.PI * 120 * 0.15} ${2 * Math.PI * 120}`}
                      strokeDashoffset={`-${2 * Math.PI * 120 * 0.85}`}
                    />
                  </svg>
                  <div style={{ 
                    position: 'absolute', 
                    top: '50%', 
                    left: '50%', 
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '28px', fontWeight: '700', color: '#1f2937' }}>
                      ₺{stats.revenue.toLocaleString()}
                    </div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Gelir</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Departman Bazında Gelir */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Departman Bazında Gelir Dağılımı
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                {[
                  { department: 'Kardiyoloji', revenue: 45000, percentage: 18, color: '#ef4444' },
                  { department: 'Dahiliye', revenue: 38000, percentage: 15, color: '#3b82f6' },
                  { department: 'Nöroloji', revenue: 32000, percentage: 13, color: '#8b5cf6' },
                  { department: 'Ortopedi', revenue: 28000, percentage: 11, color: '#10b981' },
                  { department: 'Jinekoloji', revenue: 25000, percentage: 10, color: '#ec4899' },
                  { department: 'Göğüs Hastalıkları', revenue: 22000, percentage: 9, color: '#06b6d4' },
                  { department: 'Endokrinoloji', revenue: 20000, percentage: 8, color: '#f59e0b' },
                  { department: 'Üroloji', revenue: 18000, percentage: 7, color: '#84cc16' },
                  { department: 'Göz Hastalıkları', revenue: 15000, percentage: 6, color: '#6366f1' },
                  { department: 'KBB', revenue: 12000, percentage: 5, color: '#a855f7' },
                  { department: 'Dermatoloji', revenue: 10000, percentage: 4, color: '#14b8a6' },
                  { department: 'Psikiyatri', revenue: 8000, percentage: 3, color: '#f97316' }
                ].map((dept, index) => {
                  return (
                    <div key={index} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '16px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <div style={{ 
                        width: '12px', 
                        height: '12px', 
                        backgroundColor: dept.color, 
                        borderRadius: '50%', 
                        marginRight: '16px',
                        flexShrink: 0
                      }}></div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '4px' }}>
                          {dept.department}
                        </div>
                        <div style={{ fontSize: '14px', color: '#6b7280' }}>
                          %{dept.percentage} • {dept.revenue.toLocaleString()} TL
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '20px', fontWeight: '700', color: dept.color }}>
                          ₺{dept.revenue.toLocaleString()}
                        </div>
                        <div style={{ 
                          width: '100px', 
                          height: '6px', 
                          backgroundColor: '#e5e7eb', 
                          borderRadius: '3px',
                          marginTop: '4px'
                        }}>
                          <div style={{ 
                            width: `${dept.percentage}%`, 
                            height: '100%', 
                            backgroundColor: dept.color, 
                            borderRadius: '3px' 
                          }}></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Günlük Gelir Trendi */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Son 30 Günlük Gelir Trendi
              </h3>
              <div style={{ 
                padding: '20px', 
                backgroundColor: '#f8fafc', 
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(30, 1fr)', gap: '2px', height: '100px', alignItems: 'end' }}>
                  {Array.from({ length: 30 }, (_, i) => {
                    const height = Math.random() * 80 + 20; // 20-100 arası yükseklik
                    const isToday = i === 29;
                    return (
                      <div key={i} style={{
                        height: `${height}%`,
                        backgroundColor: isToday ? '#10b981' : '#3b82f6',
                        borderRadius: '2px',
                        position: 'relative',
                        opacity: isToday ? 1 : 0.7
                      }}>
                        {isToday && (
                          <div style={{
                            position: 'absolute',
                            top: '-20px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            fontSize: '10px',
                            color: '#10b981',
                            fontWeight: '600'
                          }}>
                            Bugün
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginTop: '8px',
                  fontSize: '12px',
                  color: '#6b7280'
                }}>
                  <span>30 gün önce</span>
                  <span>Bugün</span>
                </div>
              </div>
            </div>

            {/* Gelir Karşılaştırması */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Gelir Karşılaştırması
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                <div style={{ 
                  padding: '20px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                    Bu Ay vs Geçen Ay
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '14px', color: '#6b7280' }}>Bu Ay</span>
                    <span style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>₺{stats.revenue.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '14px', color: '#6b7280' }}>Geçen Ay</span>
                    <span style={{ fontSize: '16px', fontWeight: '600', color: '#6b7280' }}>₺{(stats.revenue * 0.9).toLocaleString()}</span>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '4px',
                    color: '#10b981',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    <TrendingUp size={16} />
                    +%11.1 artış
                  </div>
                </div>

                <div style={{ 
                  padding: '20px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                    Hedef vs Gerçekleşen
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '14px', color: '#6b7280' }}>Hedef</span>
                    <span style={{ fontSize: '16px', fontWeight: '600', color: '#6b7280' }}>₺{(stats.revenue / 1.1).toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '14px', color: '#6b7280' }}>Gerçekleşen</span>
                    <span style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>₺{stats.revenue.toLocaleString()}</span>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '4px',
                    color: '#10b981',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    <TrendingUp size={16} />
                    +%10 hedef aşımı
                  </div>
                </div>
              </div>
            </div>

            {/* Son Güncelleme */}
            <div style={{ 
              textAlign: 'center', 
              padding: '12px', 
              backgroundColor: '#f3f4f6', 
              borderRadius: '8px',
              fontSize: '12px',
              color: '#6b7280'
            }}>
              Son güncelleme: {new Date().toLocaleString('tr-TR')}
            </div>
          </div>
        </div>
      )}

      {/* Sistem Ayarları Modal */}
      {showSystemSettings && (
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
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                <Settings size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Sistem Ayarları
              </h2>
              <button 
                onClick={() => setShowSystemSettings(false)}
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

            <div style={{ display: 'grid', gap: '20px' }}>
              {/* Genel Ayarlar */}
              <div className="minimal-card" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Genel Ayarlar
                </h3>
                <div style={{ display: 'grid', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', color: '#374151' }}>Hastane Adı</span>
                    <input 
                      type="text" 
                      defaultValue="İstanbul Şehir Hastanesi"
                      style={{
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        width: '200px'
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', color: '#374151' }}>Sistem Dili</span>
                    <select style={{
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      width: '200px'
                    }}>
                      <option value="tr">Türkçe</option>
                      <option value="en">English</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', color: '#374151' }}>Saat Dilimi</span>
                    <select style={{
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      width: '200px'
                    }}>
                      <option value="Europe/Istanbul">Europe/Istanbul (UTC+3)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Güvenlik Ayarları */}
              <div className="minimal-card" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Güvenlik Ayarları
                </h3>
                <div style={{ display: 'grid', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', color: '#374151' }}>Oturum Süresi (dakika)</span>
                    <input 
                      type="number" 
                      defaultValue="30"
                      style={{
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        width: '200px'
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', color: '#374151' }}>Maksimum Giriş Denemesi</span>
                    <input 
                      type="number" 
                      defaultValue="5"
                      style={{
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        width: '200px'
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={{ fontSize: '14px', color: '#374151', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input type="checkbox" defaultChecked />
                      İki Faktörlü Kimlik Doğrulama
                    </label>
                  </div>
                </div>
              </div>

              {/* Bildirim Ayarları */}
              <div className="minimal-card" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Bildirim Ayarları
                </h3>
                <div style={{ display: 'grid', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={{ fontSize: '14px', color: '#374151', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input type="checkbox" defaultChecked />
                      E-posta Bildirimleri
                    </label>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={{ fontSize: '14px', color: '#374151', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input type="checkbox" defaultChecked />
                      SMS Bildirimleri
                    </label>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={{ fontSize: '14px', color: '#374151', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input type="checkbox" />
                      Push Bildirimleri
                    </label>
                  </div>
                </div>
              </div>

              {/* Kaydet Butonu */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  onClick={() => setShowSystemSettings(false)}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  İptal
                </button>
                <button 
                  onClick={() => {
                    alert('Ayarlar kaydedildi!');
                    setShowSystemSettings(false);
                  }}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  Kaydet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Raporlar Modal */}
      {showReports && (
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
            maxWidth: '1000px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                <FileText size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Raporlar
              </h2>
              <button 
                onClick={() => setShowReports(false)}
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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              {/* Hasta Raporları */}
              <div className="minimal-card" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Hasta Raporları
                </h3>
                <div style={{ display: 'grid', gap: '8px' }}>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'patient_demographic',
                        title: 'Hasta Demografik Raporu',
                        icon: '📊'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    📊 Hasta Demografik Raporu
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'admission',
                        title: 'Yatış Raporu',
                        icon: '🏥'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    🏥 Yatış Raporu
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'medication',
                        title: 'İlaç Kullanım Raporu',
                        icon: '💊'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    💊 İlaç Kullanım Raporu
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'laboratory',
                        title: 'Laboratuvar Sonuçları',
                        icon: '🔬'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    🔬 Laboratuvar Sonuçları
                  </button>
                </div>
              </div>

              {/* Finansal Raporlar */}
              <div className="minimal-card" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Finansal Raporlar
                </h3>
                <div style={{ display: 'grid', gap: '8px' }}>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'income_expense',
                        title: 'Gelir-Gider Raporu',
                        icon: '💰'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    💰 Gelir-Gider Raporu
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'monthly_performance',
                        title: 'Aylık Performans Raporu',
                        icon: '📈'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    📈 Aylık Performans Raporu
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'department_profitability',
                        title: 'Departman Karlılık Raporu',
                        icon: '🏥'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    🏥 Departman Karlılık Raporu
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'budget_analysis',
                        title: 'Bütçe Analizi',
                        icon: '📊'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    📊 Bütçe Analizi
                  </button>
                </div>
              </div>

              {/* Operasyonel Raporlar */}
              <div className="minimal-card" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Operasyonel Raporlar
                </h3>
                <div style={{ display: 'grid', gap: '8px' }}>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'doctor_performance',
                        title: 'Doktor Performans Raporu',
                        icon: '👨‍⚕️'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    👨‍⚕️ Doktor Performans Raporu
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'appointment_analysis',
                        title: 'Randevu Analizi',
                        icon: '📅'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    📅 Randevu Analizi
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'bed_occupancy',
                        title: 'Yatak Doluluk Raporu',
                        icon: '🏥'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    🏥 Yatak Doluluk Raporu
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'waiting_times',
                        title: 'Bekleme Süreleri',
                        icon: '⏱️'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    ⏱️ Bekleme Süreleri
                  </button>
                </div>
              </div>

              {/* Sistem Raporları */}
              <div className="minimal-card" style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Sistem Raporları
                </h3>
                <div style={{ display: 'grid', gap: '8px' }}>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'security_logs',
                        title: 'Güvenlik Logları',
                        icon: '🔐'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    🔐 Güvenlik Logları
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'system_usage',
                        title: 'Sistem Kullanım İstatistikleri',
                        icon: '📊'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    📊 Sistem Kullanım İstatistikleri
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'error_reports',
                        title: 'Hata Raporları',
                        icon: '⚠️'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    ⚠️ Hata Raporları
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReport({
                        type: 'performance_metrics',
                        title: 'Performans Metrikleri',
                        icon: '📈'
                      });
                      setShowReportDetail(true);
                    }}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f3f4f6',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    📈 Performans Metrikleri
                  </button>
                </div>
              </div>
            </div>

            {/* Rapor Oluştur Butonu */}
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <button 
                onClick={() => {
                  alert('Rapor oluşturuluyor...');
                  setShowReports(false);
                }}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '16px',
                  cursor: 'pointer'
                }}
              >
                📄 Özel Rapor Oluştur
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Personel Yönetimi Modal */}
      {showPersonnelManagement && (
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
            maxWidth: '1000px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                <Users size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Personel Yönetimi
              </h2>
              <button 
                onClick={() => setShowPersonnelManagement(false)}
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

            {/* Personel Yönetimi Navigasyon */}
            <div style={{ 
              display: 'flex', 
              gap: '8px', 
              marginBottom: '20px',
              padding: '4px',
              backgroundColor: '#f3f4f6',
              borderRadius: '8px'
            }}>
              {[
                { id: 'list', label: 'Personel Listesi', icon: '👥' },
                { id: 'add', label: 'Yeni Personel Ekle', icon: '➕' },
                { id: 'leave', label: 'İzin Yönetimi', icon: '📅' },
                { id: 'performance', label: 'Performans Değerlendirme', icon: '📊' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPersonnelSection(item.id)}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: personnelSection === item.id ? '#3b82f6' : 'transparent',
                    color: personnelSection === item.id ? 'white' : '#6b7280',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>

            {/* Personel Listesi */}
            {personnelSection === 'list' && (
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Personel Listesi
                </h3>
                <div style={{ 
                  padding: '20px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    {[
                      { name: 'Dr. Ahmet Yılmaz', position: 'Kardiyoloji Uzmanı', department: 'Kardiyoloji', status: 'Aktif', phone: '0532 123 4567', email: 'ahmet.yilmaz@hospital.com', joinDate: '2020-01-15', color: '#10b981' },
                      { name: 'Dr. Ayşe Demir', position: 'Nöroloji Uzmanı', department: 'Nöroloji', status: 'Aktif', phone: '0532 234 5678', email: 'ayse.demir@hospital.com', joinDate: '2019-03-20', color: '#3b82f6' },
                      { name: 'Dr. Mehmet Kaya', position: 'Ortopedi Uzmanı', department: 'Ortopedi', status: 'Aktif', phone: '0532 345 6789', email: 'mehmet.kaya@hospital.com', joinDate: '2021-06-10', color: '#8b5cf6' },
                      { name: 'Hemşire Fatma Özkan', position: 'Baş Hemşire', department: 'Genel', status: 'Aktif', phone: '0532 456 7890', email: 'fatma.ozkan@hospital.com', joinDate: '2018-09-05', color: '#f59e0b' },
                      { name: 'Dr. Ali Çelik', position: 'Gastroenteroloji Uzmanı', department: 'Gastroenteroloji', status: 'İzinli', phone: '0532 567 8901', email: 'ali.celik@hospital.com', joinDate: '2020-11-12', color: '#ef4444' },
                      { name: 'Teknisyen Zeynep Arslan', position: 'Laboratuvar Teknisyeni', department: 'Laboratuvar', status: 'Aktif', phone: '0532 678 9012', email: 'zeynep.arslan@hospital.com', joinDate: '2022-02-28', color: '#ec4899' }
                    ].map((person, index) => (
                      <div key={index} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '16px',
                        padding: '16px',
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ width: '40px', height: '40px', backgroundColor: person.color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600', fontSize: '14px' }}>
                          {person.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px' }}>{person.name}</div>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{person.position} - {person.department}</div>
                          <div style={{ fontSize: '11px', color: '#6b7280' }}>{person.phone} • {person.email}</div>
                        </div>
                        <div style={{ textAlign: 'center', marginRight: '16px' }}>
                          <div style={{ 
                            fontSize: '11px', 
                            color: person.status === 'Aktif' ? '#10b981' : '#ef4444', 
                            backgroundColor: person.status === 'Aktif' ? '#10b98120' : '#ef444420',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontWeight: '600'
                          }}>{person.status}</div>
                          <div style={{ fontSize: '10px', color: '#6b7280', marginTop: '4px' }}>İşe Giriş: {person.joinDate}</div>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button style={{
                            padding: '6px 12px',
                            backgroundColor: '#3b82f6',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '11px',
                            cursor: 'pointer'
                          }}>
                            Düzenle
                          </button>
                          <button style={{
                            padding: '6px 12px',
                            backgroundColor: '#6b7280',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '11px',
                            cursor: 'pointer'
                          }}>
                            Detay
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Yeni Personel Ekle */}
            {personnelSection === 'add' && (
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Yeni Personel Ekle
                </h3>
                <div style={{ 
                  padding: '20px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                        Ad Soyad
                      </label>
                      <input type="text" style={{
                        width: '100%',
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        backgroundColor: 'white'
                      }} placeholder="Ad Soyad giriniz" />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                        Pozisyon
                      </label>
                      <select style={{
                        width: '100%',
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        backgroundColor: 'white'
                      }}>
                        <option value="">Pozisyon seçiniz</option>
                        <option value="doctor">Doktor</option>
                        <option value="nurse">Hemşire</option>
                        <option value="technician">Teknisyen</option>
                        <option value="admin">Yönetici</option>
                        <option value="other">Diğer</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                        Departman
                      </label>
                      <select style={{
                        width: '100%',
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        backgroundColor: 'white'
                      }}>
                        <option value="">Departman seçiniz</option>
                        <option value="cardiology">Kardiyoloji</option>
                        <option value="neurology">Nöroloji</option>
                        <option value="orthopedics">Ortopedi</option>
                        <option value="dermatology">Dermatoloji</option>
                        <option value="gastroenterology">Gastroenteroloji</option>
                        <option value="laboratory">Laboratuvar</option>
                        <option value="general">Genel</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                        Telefon
                      </label>
                      <input type="tel" style={{
                        width: '100%',
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        backgroundColor: 'white'
                      }} placeholder="0532 123 4567" />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                        E-posta
                      </label>
                      <input type="email" style={{
                        width: '100%',
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        backgroundColor: 'white'
                      }} placeholder="ornek@hospital.com" />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                        İşe Giriş Tarihi
                      </label>
                      <input type="date" style={{
                        width: '100%',
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        backgroundColor: 'white'
                      }} />
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                        Adres
                      </label>
                      <textarea style={{
                        width: '100%',
                        padding: '8px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        backgroundColor: 'white',
                        minHeight: '80px',
                        resize: 'vertical'
                      }} placeholder="Adres bilgilerini giriniz"></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                    <button style={{
                      padding: '10px 20px',
                      backgroundColor: '#6b7280',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}>
                      İptal
                    </button>
                    <button style={{
                      padding: '10px 20px',
                      backgroundColor: '#10b981',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '500',
                      cursor: 'pointer'
                    }}>
                      Personel Ekle
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* İzin Yönetimi */}
            {personnelSection === 'leave' && (
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  İzin Yönetimi
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Bekleyen İzin Talepleri
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { name: 'Dr. Ahmet Yılmaz', type: 'Yıllık İzin', days: 5, startDate: '2024-01-20', status: 'Beklemede', color: '#f59e0b' },
                        { name: 'Hemşire Fatma Özkan', type: 'Hastalık İzni', days: 3, startDate: '2024-01-18', status: 'Onaylandı', color: '#10b981' },
                        { name: 'Dr. Ayşe Demir', type: 'Doğum İzni', days: 90, startDate: '2024-02-01', status: 'Beklemede', color: '#3b82f6' },
                        { name: 'Teknisyen Zeynep Arslan', type: 'Yıllık İzin', days: 7, startDate: '2024-01-25', status: 'Reddedildi', color: '#ef4444' }
                      ].map((leave, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center',
                          padding: '12px',
                          backgroundColor: 'white',
                          borderRadius: '6px',
                          border: '1px solid #e5e7eb'
                        }}>
                          <div>
                            <div style={{ fontSize: '12px', fontWeight: '600', color: '#1f2937' }}>{leave.name}</div>
                            <div style={{ fontSize: '11px', color: '#6b7280' }}>{leave.type} - {leave.days} gün</div>
                            <div style={{ fontSize: '10px', color: '#6b7280' }}>Başlangıç: {leave.startDate}</div>
                          </div>
                          <div style={{ 
                            fontSize: '10px', 
                            color: leave.color, 
                            backgroundColor: leave.color + '20',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontWeight: '600'
                          }}>{leave.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      İzin İstatistikleri
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { label: 'Toplam İzin Günü', value: '1,245', color: '#3b82f6' },
                        { label: 'Kullanılan İzin', value: '892', color: '#10b981' },
                        { label: 'Kalan İzin', value: '353', color: '#f59e0b' },
                        { label: 'Bekleyen Talep', value: '12', color: '#ef4444' },
                        { label: 'Ort. İzin Süresi', value: '5.2 gün', color: '#8b5cf6' },
                        { label: 'En Çok İzin Alan', value: 'Dr. Mehmet Kaya', color: '#ec4899' }
                      ].map((stat, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center',
                          padding: '8px 0',
                          borderBottom: index < 5 ? '1px solid #e5e7eb' : 'none'
                        }}>
                          <span style={{ fontSize: '12px', color: '#6b7280' }}>{stat.label}</span>
                          <span style={{ fontSize: '12px', fontWeight: '600', color: stat.color }}>{stat.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ 
                  padding: '20px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                    Yeni İzin Talebi Oluştur
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                        Personel
                      </label>
                      <select style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '12px',
                        backgroundColor: 'white'
                      }}>
                        <option value="">Personel seçiniz</option>
                        <option value="ahmet">Dr. Ahmet Yılmaz</option>
                        <option value="ayse">Dr. Ayşe Demir</option>
                        <option value="mehmet">Dr. Mehmet Kaya</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                        İzin Türü
                      </label>
                      <select style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '12px',
                        backgroundColor: 'white'
                      }}>
                        <option value="">İzin türü seçiniz</option>
                        <option value="annual">Yıllık İzin</option>
                        <option value="sick">Hastalık İzni</option>
                        <option value="maternity">Doğum İzni</option>
                        <option value="emergency">Acil İzin</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                        Başlangıç Tarihi
                      </label>
                      <input type="date" style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '12px',
                        backgroundColor: 'white'
                      }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                        Bitiş Tarihi
                      </label>
                      <input type="date" style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '12px',
                        backgroundColor: 'white'
                      }} />
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                        Açıklama
                      </label>
                      <textarea style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '12px',
                        backgroundColor: 'white',
                        minHeight: '60px',
                        resize: 'vertical'
                      }} placeholder="İzin açıklaması"></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
                    <button style={{
                      padding: '6px 12px',
                      backgroundColor: '#6b7280',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}>
                      İptal
                    </button>
                    <button style={{
                      padding: '6px 12px',
                      backgroundColor: '#3b82f6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}>
                      Talep Oluştur
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Performans Değerlendirme */}
            {personnelSection === 'performance' && (
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Performans Değerlendirme
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Performans Metrikleri
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { metric: 'Ortalama Değerlendirme', value: '4.2/5', color: '#10b981' },
                        { metric: 'En Yüksek Puan', value: '4.8/5', color: '#3b82f6' },
                        { metric: 'En Düşük Puan', value: '3.5/5', color: '#ef4444' },
                        { metric: 'Değerlendirilen Personel', value: '156', color: '#8b5cf6' },
                        { metric: 'Bekleyen Değerlendirme', value: '23', color: '#f59e0b' },
                        { metric: 'Bu Ay Değerlendirme', value: '45', color: '#ec4899' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center',
                          padding: '8px 0',
                          borderBottom: index < 5 ? '1px solid #e5e7eb' : 'none'
                        }}>
                          <span style={{ fontSize: '12px', color: '#6b7280' }}>{item.metric}</span>
                          <span style={{ fontSize: '12px', fontWeight: '600', color: item.color }}>{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      En İyi Performans Gösterenler
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { name: 'Dr. Ahmet Yılmaz', score: 4.8, department: 'Kardiyoloji', color: '#10b981' },
                        { name: 'Dr. Ayşe Demir', score: 4.7, department: 'Nöroloji', color: '#3b82f6' },
                        { name: 'Hemşire Fatma Özkan', score: 4.6, department: 'Genel', color: '#8b5cf6' },
                        { name: 'Dr. Mehmet Kaya', score: 4.5, department: 'Ortopedi', color: '#f59e0b' },
                        { name: 'Teknisyen Zeynep Arslan', score: 4.4, department: 'Laboratuvar', color: '#ec4899' }
                      ].map((person, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center',
                          padding: '8px',
                          backgroundColor: 'white',
                          borderRadius: '4px',
                          border: '1px solid #e5e7eb'
                        }}>
                          <div>
                            <div style={{ fontSize: '11px', fontWeight: '600', color: '#1f2937' }}>{person.name}</div>
                            <div style={{ fontSize: '10px', color: '#6b7280' }}>{person.department}</div>
                          </div>
                          <div style={{ 
                            fontSize: '11px', 
                            fontWeight: '600', 
                            color: person.color,
                            backgroundColor: person.color + '20',
                            padding: '2px 6px',
                            borderRadius: '3px'
                          }}>{person.score}/5</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ 
                  padding: '20px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                    Yeni Performans Değerlendirmesi
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                        Personel
                      </label>
                      <select style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '12px',
                        backgroundColor: 'white'
                      }}>
                        <option value="">Personel seçiniz</option>
                        <option value="ahmet">Dr. Ahmet Yılmaz</option>
                        <option value="ayse">Dr. Ayşe Demir</option>
                        <option value="mehmet">Dr. Mehmet Kaya</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                        Değerlendirme Dönemi
                      </label>
                      <select style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '12px',
                        backgroundColor: 'white'
                      }}>
                        <option value="">Dönem seçiniz</option>
                        <option value="2024-q1">2024 Q1</option>
                        <option value="2024-q2">2024 Q2</option>
                        <option value="2024-q3">2024 Q3</option>
                        <option value="2024-q4">2024 Q4</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                        Genel Puan (1-5)
                      </label>
                      <select style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '12px',
                        backgroundColor: 'white'
                      }}>
                        <option value="">Puan seçiniz</option>
                        <option value="5">5 - Mükemmel</option>
                        <option value="4">4 - İyi</option>
                        <option value="3">3 - Orta</option>
                        <option value="2">2 - Zayıf</option>
                        <option value="1">1 - Çok Zayıf</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                        Değerlendirme Tarihi
                      </label>
                      <input type="date" style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '12px',
                        backgroundColor: 'white'
                      }} />
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>
                        Değerlendirme Notları
                      </label>
                      <textarea style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '4px',
                        fontSize: '12px',
                        backgroundColor: 'white',
                        minHeight: '80px',
                        resize: 'vertical'
                      }} placeholder="Performans değerlendirme notları"></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
                    <button style={{
                      padding: '6px 12px',
                      backgroundColor: '#6b7280',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}>
                      İptal
                    </button>
                    <button style={{
                      padding: '6px 12px',
                      backgroundColor: '#8b5cf6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}>
                      Değerlendirme Kaydet
                    </button>
                  </div>
                </div>
              </div>
            )}


          </div>
        </div>
      )}

      {/* Rapor Detayları Modal */}
      {showReportDetail && selectedReport && (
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
            maxWidth: '1200px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                <span style={{ marginRight: '8px' }}>{selectedReport.icon}</span>
                {selectedReport.title}
              </h2>
              <button 
                onClick={() => {
                  setShowReportDetail(false);
                  setSelectedReport(null);
                }}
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

            {/* Rapor İçeriği */}
            <div style={{ marginBottom: '20px' }}>
              {selectedReport.type === 'patient_demographic' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Hasta Demografik Analizi
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>
                        {patients.length}
                      </div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Hasta</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>
                        {Math.floor(patients.length * 0.45)}
                      </div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Kadın Hasta</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>
                        {Math.floor(patients.length * 0.55)}
                      </div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Erkek Hasta</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>
                        {Math.floor(patients.length * 0.35)}
                      </div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>65+ Yaş</div>
                    </div>
                  </div>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Yaş Grupları Dağılımı
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { range: '0-18', count: Math.floor(patients.length * 0.15), color: '#ef4444' },
                        { range: '19-35', count: Math.floor(patients.length * 0.25), color: '#3b82f6' },
                        { range: '36-50', count: Math.floor(patients.length * 0.25), color: '#10b981' },
                        { range: '51-65', count: Math.floor(patients.length * 0.20), color: '#f59e0b' },
                        { range: '65+', count: Math.floor(patients.length * 0.15), color: '#8b5cf6' }
                      ].map((group, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '60px', fontSize: '12px', color: '#6b7280' }}>{group.range}</div>
                          <div style={{ flex: 1, height: '20px', backgroundColor: '#e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
                            <div style={{ 
                              width: `${(group.count / patients.length) * 100}%`, 
                              height: '100%', 
                              backgroundColor: group.color,
                              borderRadius: '10px'
                            }}></div>
                          </div>
                          <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>{group.count}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'admission' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Yatış Raporu
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>89</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Aktif Yatış</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>156</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Bu Ay Yatış</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>4.2</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Ort. Yatış Süresi</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>59%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Doluluk Oranı</div>
                    </div>
                  </div>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Departman Bazında Yatış Dağılımı
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { department: 'Kardiyoloji', admissions: 28, color: '#ef4444' },
                        { department: 'Dahiliye', admissions: 24, color: '#3b82f6' },
                        { department: 'Nöroloji', admissions: 20, color: '#8b5cf6' },
                        { department: 'Ortopedi', admissions: 18, color: '#10b981' },
                        { department: 'Jinekoloji', admissions: 16, color: '#ec4899' },
                        { department: 'Göğüs Hastalıkları', admissions: 14, color: '#06b6d4' },
                        { department: 'Üroloji', admissions: 12, color: '#84cc16' },
                        { department: 'Diğer', admissions: 24, color: '#6b7280' }
                      ].map((dept, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{dept.department}</div>
                          <div style={{ flex: 1, height: '20px', backgroundColor: '#e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
                            <div style={{ 
                              width: `${(dept.admissions / 156) * 100}%`, 
                              height: '100%', 
                              backgroundColor: dept.color,
                              borderRadius: '10px'
                            }}></div>
                          </div>
                          <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>{dept.admissions}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'medication' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    İlaç Kullanım Raporu
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>1,247</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Reçete</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>3,456</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam İlaç</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>₺45,230</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>İlaç Maliyeti</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>2.8</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Ort. İlaç/Hasta</div>
                    </div>
                  </div>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      En Çok Kullanılan İlaçlar
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { name: 'Paracetamol 500mg', count: 156, cost: 2340, color: '#ef4444' },
                        { name: 'Ibuprofen 400mg', count: 142, cost: 2840, color: '#3b82f6' },
                        { name: 'Amoxicillin 500mg', count: 128, cost: 3840, color: '#10b981' },
                        { name: 'Metformin 850mg', count: 115, cost: 1725, color: '#f59e0b' },
                        { name: 'Lisinopril 10mg', count: 98, cost: 1960, color: '#8b5cf6' },
                        { name: 'Atorvastatin 20mg', count: 87, cost: 2610, color: '#ec4899' },
                        { name: 'Omeprazole 20mg', count: 76, cost: 1520, color: '#06b6d4' },
                        { name: 'Amlodipine 5mg', count: 65, cost: 1300, color: '#84cc16' }
                      ].map((med, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '12px',
                          padding: '8px',
                          backgroundColor: 'white',
                          borderRadius: '6px',
                          border: '1px solid #e5e7eb'
                        }}>
                          <div style={{ width: '200px', fontSize: '12px', color: '#6b7280' }}>{med.name}</div>
                          <div style={{ width: '60px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{med.count}</div>
                          <div style={{ width: '80px', fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>₺{med.cost}</div>
                          <div style={{ flex: 1, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                            <div style={{ 
                              width: `${(med.count / 156) * 100}%`, 
                              height: '100%', 
                              backgroundColor: med.color,
                              borderRadius: '8px'
                            }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'laboratory' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Laboratuvar Sonuçları
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>2,456</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Test</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>2,234</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Normal Sonuç</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#ef4444', marginBottom: '4px' }}>222</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Anormal Sonuç</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>91%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Normal Oranı</div>
                    </div>
                  </div>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Test Türleri Dağılımı
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { test: 'Kan Sayımı (CBC)', count: 456, normal: 412, abnormal: 44, color: '#ef4444' },
                        { test: 'Biyokimya Paneli', count: 389, normal: 356, abnormal: 33, color: '#3b82f6' },
                        { test: 'Lipid Profili', count: 234, normal: 198, abnormal: 36, color: '#10b981' },
                        { test: 'Karaciğer Fonksiyon', count: 198, normal: 175, abnormal: 23, color: '#f59e0b' },
                        { test: 'Böbrek Fonksiyon', count: 156, normal: 142, abnormal: 14, color: '#8b5cf6' },
                        { test: 'Tiroid Fonksiyon', count: 134, normal: 121, abnormal: 13, color: '#ec4899' },
                        { test: 'İdrar Analizi', count: 289, normal: 267, abnormal: 22, color: '#06b6d4' },
                        { test: 'Diğer Testler', count: 600, normal: 561, abnormal: 39, color: '#6b7280' }
                      ].map((test, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '12px',
                          padding: '8px',
                          backgroundColor: 'white',
                          borderRadius: '6px',
                          border: '1px solid #e5e7eb'
                        }}>
                          <div style={{ width: '180px', fontSize: '12px', color: '#6b7280' }}>{test.test}</div>
                          <div style={{ width: '60px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{test.count}</div>
                          <div style={{ width: '60px', fontSize: '12px', color: '#10b981', textAlign: 'center' }}>{test.normal}</div>
                          <div style={{ width: '60px', fontSize: '12px', color: '#ef4444', textAlign: 'center' }}>{test.abnormal}</div>
                          <div style={{ flex: 1, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                            <div style={{ 
                              width: `${(test.count / 600) * 100}%`, 
                              height: '100%', 
                              backgroundColor: test.color,
                              borderRadius: '8px'
                            }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'income_expense' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Gelir-Gider Raporu
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>₺125,000</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Gelir</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#ef4444', marginBottom: '4px' }}>₺78,500</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Gider</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>₺46,500</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Net Kar</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>37%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Kar Marjı</div>
                    </div>
                  </div>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Gider Kategorileri
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { category: 'Personel Maaşları', amount: 45000, percentage: 57, color: '#ef4444' },
                        { category: 'Tıbbi Malzemeler', amount: 12500, percentage: 16, color: '#3b82f6' },
                        { category: 'İlaç ve Eczane', amount: 8500, percentage: 11, color: '#10b981' },
                        { category: 'Enerji ve Altyapı', amount: 6500, percentage: 8, color: '#f59e0b' },
                        { category: 'Temizlik ve Bakım', amount: 3200, percentage: 4, color: '#8b5cf6' },
                        { category: 'Diğer Giderler', amount: 1800, percentage: 2, color: '#6b7280' }
                      ].map((item, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '150px', fontSize: '12px', color: '#6b7280' }}>{item.category}</div>
                          <div style={{ width: '80px', fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>₺{item.amount.toLocaleString()}</div>
                          <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>%{item.percentage}</div>
                          <div style={{ flex: 1, height: '20px', backgroundColor: '#e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
                            <div style={{ 
                              width: `${item.percentage}%`, 
                              height: '100%', 
                              backgroundColor: item.color,
                              borderRadius: '10px'
                            }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'monthly_performance' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Aylık Performans Raporu
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>92%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Genel Performans</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>1,247</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Hasta</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>4.2</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Ort. Memnuniyet</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>15</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Gün Ort. Bekleme</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Departman Performansı
                      </h4>
                      <div style={{ display: 'grid', gap: '8px' }}>
                        {[
                          { dept: 'Kardiyoloji', performance: 95, patients: 156, revenue: 45000, color: '#ef4444' },
                          { dept: 'Dahiliye', performance: 88, patients: 134, revenue: 38000, color: '#3b82f6' },
                          { dept: 'Nöroloji', performance: 91, patients: 98, revenue: 32000, color: '#8b5cf6' },
                          { dept: 'Ortopedi', performance: 87, patients: 87, revenue: 28000, color: '#10b981' },
                          { dept: 'Jinekoloji', performance: 93, patients: 76, revenue: 25000, color: '#ec4899' },
                          { dept: 'Göğüs Hastalıkları', performance: 89, patients: 65, revenue: 22000, color: '#06b6d4' }
                        ].map((dept, index) => (
                          <div key={index} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '12px',
                            padding: '8px',
                            backgroundColor: 'white',
                            borderRadius: '6px',
                            border: '1px solid #e5e7eb'
                          }}>
                            <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{dept.dept}</div>
                            <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.performance}%</div>
                            <div style={{ width: '50px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.patients}</div>
                            <div style={{ width: '70px', fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>₺{dept.revenue.toLocaleString()}</div>
                            <div style={{ flex: 1, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                              <div style={{ 
                                width: `${dept.performance}%`, 
                                height: '100%', 
                                backgroundColor: dept.color,
                                borderRadius: '8px'
                              }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Hasta Memnuniyet Analizi
                      </h4>
                      <div style={{ display: 'grid', gap: '12px' }}>
                        {[
                          { aspect: 'Doktor İletişimi', rating: 4.5, count: 1247, color: '#10b981' },
                          { aspect: 'Hizmet Kalitesi', rating: 4.2, count: 1247, color: '#3b82f6' },
                          { aspect: 'Bekleme Süresi', rating: 3.8, count: 1247, color: '#f59e0b' },
                          { aspect: 'Temizlik', rating: 4.6, count: 1247, color: '#8b5cf6' },
                          { aspect: 'Personel Davranışı', rating: 4.4, count: 1247, color: '#ec4899' },
                          { aspect: 'Genel Memnuniyet', rating: 4.2, count: 1247, color: '#06b6d4' }
                        ].map((item, index) => (
                          <div key={index} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '12px',
                            padding: '8px',
                            backgroundColor: 'white',
                            borderRadius: '6px',
                            border: '1px solid #e5e7eb'
                          }}>
                            <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{item.aspect}</div>
                            <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{item.rating}/5</div>
                            <div style={{ flex: 1, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                              <div style={{ 
                                width: `${(item.rating / 5) * 100}%`, 
                                height: '100%', 
                                backgroundColor: item.color,
                                borderRadius: '8px'
                              }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Aylık Hedefler vs Gerçekleşen
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                      {[
                        { metric: 'Hasta Sayısı', target: 1200, actual: 1247, unit: 'hasta', color: '#10b981' },
                        { metric: 'Gelir Hedefi', target: 120000, actual: 125000, unit: '₺', color: '#3b82f6' },
                        { metric: 'Memnuniyet Skoru', target: 4.0, actual: 4.2, unit: '/5', color: '#8b5cf6' },
                        { metric: 'Bekleme Süresi', target: 10, actual: 15, unit: 'gün', color: '#ef4444' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          padding: '16px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb'
                        }}>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>{item.metric}</div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <span style={{ fontSize: '12px', color: '#6b7280' }}>Hedef: {item.target.toLocaleString()} {item.unit}</span>
                            <span style={{ fontSize: '12px', color: '#6b7280' }}>Gerçek: {item.actual.toLocaleString()} {item.unit}</span>
                          </div>
                          <div style={{ height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ 
                              width: `${Math.min((item.actual / item.target) * 100, 100)}%`, 
                              height: '100%', 
                              backgroundColor: item.color,
                              borderRadius: '4px'
                            }}></div>
                          </div>
                          <div style={{ fontSize: '12px', color: item.actual >= item.target ? '#10b981' : '#ef4444', marginTop: '4px', textAlign: 'right' }}>
                            {item.actual >= item.target ? '+' : ''}{((item.actual - item.target) / item.target * 100).toFixed(1)}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'department_profitability' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Departman Karlılık Raporu
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>₺46,500</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Net Kar</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>37%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Ortalama Kar Marjı</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>₺2,325</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Hasta Başına Kar</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>12</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Aktif Departman</div>
                    </div>
                  </div>
                  
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    marginBottom: '20px'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Departman Karlılık Analizi
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { dept: 'Kardiyoloji', revenue: 45000, cost: 28000, profit: 17000, margin: 38, patients: 156, color: '#ef4444' },
                        { dept: 'Dahiliye', revenue: 38000, cost: 24000, profit: 14000, margin: 37, patients: 134, color: '#3b82f6' },
                        { dept: 'Nöroloji', revenue: 32000, cost: 20000, profit: 12000, margin: 38, patients: 98, color: '#8b5cf6' },
                        { dept: 'Ortopedi', revenue: 28000, cost: 18000, profit: 10000, margin: 36, patients: 87, color: '#10b981' },
                        { dept: 'Jinekoloji', revenue: 25000, cost: 16000, profit: 9000, margin: 36, patients: 76, color: '#ec4899' },
                        { dept: 'Göğüs Hastalıkları', revenue: 22000, cost: 14000, profit: 8000, margin: 36, patients: 65, color: '#06b6d4' },
                        { dept: 'Endokrinoloji', revenue: 20000, cost: 13000, profit: 7000, margin: 35, patients: 58, color: '#f59e0b' },
                        { dept: 'Üroloji', revenue: 18000, cost: 12000, profit: 6000, margin: 33, patients: 52, color: '#84cc16' },
                        { dept: 'Göz Hastalıkları', revenue: 15000, cost: 10000, profit: 5000, margin: 33, patients: 43, color: '#6366f1' },
                        { dept: 'KBB', revenue: 12000, cost: 8000, profit: 4000, margin: 33, patients: 35, color: '#a855f7' },
                        { dept: 'Dermatoloji', revenue: 10000, cost: 7000, profit: 3000, margin: 30, patients: 28, color: '#14b8a6' },
                        { dept: 'Psikiyatri', revenue: 8000, cost: 6000, profit: 2000, margin: 25, patients: 22, color: '#f97316' }
                      ].map((dept, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '12px',
                          padding: '12px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb'
                        }}>
                          <div style={{ width: '120px', fontSize: '12px', color: '#6b7280', fontWeight: '600' }}>{dept.dept}</div>
                          <div style={{ width: '70px', fontSize: '12px', color: '#10b981', textAlign: 'right' }}>₺{dept.revenue.toLocaleString()}</div>
                          <div style={{ width: '70px', fontSize: '12px', color: '#ef4444', textAlign: 'right' }}>₺{dept.cost.toLocaleString()}</div>
                          <div style={{ width: '70px', fontSize: '12px', color: '#3b82f6', textAlign: 'right', fontWeight: '600' }}>₺{dept.profit.toLocaleString()}</div>
                          <div style={{ width: '50px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>%{dept.margin}</div>
                          <div style={{ width: '50px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.patients}</div>
                          <div style={{ flex: 1, height: '20px', backgroundColor: '#e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
                            <div style={{ 
                              width: `${(dept.profit / 17000) * 100}%`, 
                              height: '100%', 
                              backgroundColor: dept.color,
                              borderRadius: '10px'
                            }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(6, 1fr)', 
                      gap: '12px',
                      marginTop: '12px',
                      padding: '12px',
                      backgroundColor: '#f3f4f6',
                      borderRadius: '6px',
                      fontSize: '11px',
                      color: '#6b7280',
                      textAlign: 'center'
                    }}>
                      <div>Departman</div>
                      <div>Gelir</div>
                      <div>Maliyet</div>
                      <div>Kar</div>
                      <div>Marj</div>
                      <div>Hasta</div>
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Karlılık Trend Analizi
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                      {[
                        { dept: 'Kardiyoloji', trend: '+12%', status: 'Yükseliş', color: '#10b981' },
                        { dept: 'Dahiliye', trend: '+8%', status: 'Yükseliş', color: '#10b981' },
                        { dept: 'Nöroloji', trend: '+15%', status: 'Yükseliş', color: '#10b981' },
                        { dept: 'Ortopedi', trend: '+5%', status: 'Yükseliş', color: '#10b981' },
                        { dept: 'Jinekoloji', trend: '+3%', status: 'Yükseliş', color: '#10b981' },
                        { dept: 'Göğüs Hastalıkları', trend: '-2%', status: 'Düşüş', color: '#ef4444' },
                        { dept: 'Endokrinoloji', trend: '+7%', status: 'Yükseliş', color: '#10b981' },
                        { dept: 'Üroloji', trend: '+1%', status: 'Sabit', color: '#f59e0b' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center',
                          padding: '12px',
                          backgroundColor: 'white',
                          borderRadius: '6px',
                          border: '1px solid #e5e7eb'
                        }}>
                          <span style={{ fontSize: '12px', color: '#6b7280' }}>{item.dept}</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '12px', color: item.color, fontWeight: '600' }}>{item.trend}</span>
                            <span style={{ 
                              fontSize: '10px', 
                              color: item.color, 
                              backgroundColor: item.color + '20',
                              padding: '2px 6px',
                              borderRadius: '4px'
                            }}>{item.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'budget_analysis' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Bütçe Analizi
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>₺125,000</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Planlanan Gelir</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>₺125,000</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Gerçekleşen Gelir</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#ef4444', marginBottom: '4px' }}>₺80,000</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Planlanan Gider</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>₺78,500</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Gerçekleşen Gider</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Gelir Bütçe Analizi
                      </h4>
                      <div style={{ display: 'grid', gap: '8px' }}>
                        {[
                          { category: 'Muayene Gelirleri', budget: 75000, actual: 75000, variance: 0, color: '#10b981' },
                          { category: 'Acil Servis', budget: 31250, actual: 31250, variance: 0, color: '#3b82f6' },
                          { category: 'Laboratuvar', budget: 12500, actual: 13000, variance: 500, color: '#10b981' },
                          { category: 'Radyoloji', budget: 6250, actual: 6000, variance: -250, color: '#ef4444' },
                          { category: 'Diğer Hizmetler', budget: 0, actual: 0, variance: 0, color: '#6b7280' }
                        ].map((item, index) => (
                          <div key={index} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '12px',
                            padding: '8px',
                            backgroundColor: 'white',
                            borderRadius: '6px',
                            border: '1px solid #e5e7eb'
                          }}>
                            <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{item.category}</div>
                            <div style={{ width: '70px', fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>₺{item.budget.toLocaleString()}</div>
                            <div style={{ width: '70px', fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>₺{item.actual.toLocaleString()}</div>
                            <div style={{ 
                              width: '60px', 
                              fontSize: '12px', 
                              color: item.variance >= 0 ? '#10b981' : '#ef4444', 
                              textAlign: 'right',
                              fontWeight: '600'
                            }}>
                              {item.variance >= 0 ? '+' : ''}₺{item.variance.toLocaleString()}
                            </div>
                            <div style={{ flex: 1, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                              <div style={{ 
                                width: `${Math.min((item.actual / 75000) * 100, 100)}%`, 
                                height: '100%', 
                                backgroundColor: item.color,
                                borderRadius: '8px'
                              }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Gider Bütçe Analizi
                      </h4>
                      <div style={{ display: 'grid', gap: '8px' }}>
                        {[
                          { category: 'Personel Maaşları', budget: 45000, actual: 45000, variance: 0, color: '#ef4444' },
                          { category: 'Tıbbi Malzemeler', budget: 12000, actual: 12500, variance: 500, color: '#ef4444' },
                          { category: 'İlaç ve Eczane', budget: 8000, actual: 8500, variance: 500, color: '#ef4444' },
                          { category: 'Enerji ve Altyapı', budget: 6000, actual: 6500, variance: 500, color: '#ef4444' },
                          { category: 'Temizlik ve Bakım', budget: 3000, actual: 3200, variance: 200, color: '#ef4444' },
                          { category: 'Diğer Giderler', budget: 2000, actual: 1800, variance: -200, color: '#10b981' }
                        ].map((item, index) => (
                          <div key={index} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '12px',
                            padding: '8px',
                            backgroundColor: 'white',
                            borderRadius: '6px',
                            border: '1px solid #e5e7eb'
                          }}>
                            <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{item.category}</div>
                            <div style={{ width: '70px', fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>₺{item.budget.toLocaleString()}</div>
                            <div style={{ width: '70px', fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>₺{item.actual.toLocaleString()}</div>
                            <div style={{ 
                              width: '60px', 
                              fontSize: '12px', 
                              color: item.variance <= 0 ? '#10b981' : '#ef4444', 
                              textAlign: 'right',
                              fontWeight: '600'
                            }}>
                              {item.variance >= 0 ? '+' : ''}₺{item.variance.toLocaleString()}
                            </div>
                            <div style={{ flex: 1, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                              <div style={{ 
                                width: `${Math.min((item.actual / 45000) * 100, 100)}%`, 
                                height: '100%', 
                                backgroundColor: item.color,
                                borderRadius: '8px'
                              }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Bütçe Performans Özeti
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                      {[
                        { metric: 'Gelir Bütçe Sapması', value: '₺0', percentage: '0%', status: 'Hedefte', color: '#10b981' },
                        { metric: 'Gider Bütçe Sapması', value: '₺-1,500', percentage: '-1.9%', status: 'Altında', color: '#10b981' },
                        { metric: 'Net Kar Sapması', value: '₺+1,500', percentage: '+3.2%', status: 'Üstünde', color: '#10b981' },
                        { metric: 'Bütçe Kullanım Oranı', value: '98.1%', percentage: '98.1%', status: 'Optimal', color: '#3b82f6' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          padding: '16px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb',
                          textAlign: 'center'
                        }}>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.metric}</div>
                          <div style={{ fontSize: '18px', fontWeight: '700', color: item.color, marginBottom: '4px' }}>{item.value}</div>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>{item.percentage}</div>
                          <div style={{ 
                            fontSize: '10px', 
                            color: item.color, 
                            backgroundColor: item.color + '20',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            display: 'inline-block'
                          }}>{item.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'security_logs' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Güvenlik Logları
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#ef4444', marginBottom: '4px' }}>23</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Güvenlik Uyarısı</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>156</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Başarısız Giriş</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>2,847</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Başarılı Giriş</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>98.2%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Güvenlik Skoru</div>
                    </div>
                  </div>
                  
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    marginBottom: '20px'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Son Güvenlik Olayları
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { time: '14:32', user: 'admin@hospital.com', action: 'Başarılı giriş', ip: '192.168.1.100', status: 'success', color: '#10b981' },
                        { time: '14:28', user: 'doctor1@hospital.com', action: 'Başarısız giriş', ip: '192.168.1.105', status: 'failed', color: '#ef4444' },
                        { time: '14:15', user: 'nurse2@hospital.com', action: 'Şifre değiştirme', ip: '192.168.1.110', status: 'success', color: '#10b981' },
                        { time: '14:08', user: 'admin@hospital.com', action: 'Sistem ayarları değişikliği', ip: '192.168.1.100', status: 'warning', color: '#f59e0b' },
                        { time: '13:45', user: 'doctor3@hospital.com', action: 'Başarılı giriş', ip: '192.168.1.115', status: 'success', color: '#10b981' },
                        { time: '13:32', user: 'unknown@external.com', action: 'Yetkisiz erişim denemesi', ip: '203.0.113.45', status: 'blocked', color: '#ef4444' },
                        { time: '13:20', user: 'nurse1@hospital.com', action: 'Oturum sonlandırma', ip: '192.168.1.120', status: 'info', color: '#3b82f6' },
                        { time: '13:15', user: 'doctor2@hospital.com', action: 'Hasta verisi erişimi', ip: '192.168.1.125', status: 'success', color: '#10b981' }
                      ].map((event, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '12px',
                          padding: '12px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb'
                        }}>
                          <div style={{ width: '60px', fontSize: '12px', color: '#6b7280' }}>{event.time}</div>
                          <div style={{ width: '150px', fontSize: '12px', color: '#6b7280' }}>{event.user}</div>
                          <div style={{ flex: 1, fontSize: '12px', color: '#6b7280' }}>{event.action}</div>
                          <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{event.ip}</div>
                          <div style={{ 
                            width: '80px', 
                            fontSize: '11px', 
                            color: event.color, 
                            backgroundColor: event.color + '20',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            textAlign: 'center',
                            fontWeight: '600'
                          }}>{event.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Güvenlik İstatistikleri
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                      {[
                        { metric: 'Günlük Ortalama Giriş', value: '142', trend: '+5%', color: '#10b981' },
                        { metric: 'Başarısız Giriş Oranı', value: '5.2%', trend: '-0.8%', color: '#10b981' },
                        { metric: 'Ortalama Oturum Süresi', value: '2.3 saat', trend: '+12%', color: '#3b82f6' },
                        { metric: 'Şüpheli Aktivite', value: '3', trend: '-25%', color: '#10b981' },
                        { metric: 'İki Faktörlü Kimlik Doğrulama', value: '89%', trend: '+15%', color: '#10b981' },
                        { metric: 'Güvenlik Güncellemeleri', value: '7', trend: 'Güncel', color: '#3b82f6' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          padding: '16px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb',
                          textAlign: 'center'
                        }}>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.metric}</div>
                          <div style={{ fontSize: '18px', fontWeight: '700', color: item.color, marginBottom: '4px' }}>{item.value}</div>
                          <div style={{ fontSize: '12px', color: item.color }}>{item.trend}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'system_usage' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Sistem Kullanım İstatistikleri
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>2,847</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Aktif Kullanıcı</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>98.5%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Sistem Uptime</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>1.2s</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Ort. Yanıt Süresi</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>45GB</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Veri Transferi</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Modül Kullanım Dağılımı
                      </h4>
                      <div style={{ display: 'grid', gap: '8px' }}>
                        {[
                          { module: 'Hasta Yönetimi', usage: 95, users: 2847, color: '#ef4444' },
                          { module: 'Randevu Sistemi', usage: 88, users: 2505, color: '#3b82f6' },
                          { module: 'Doktor Paneli', usage: 76, users: 2164, color: '#8b5cf6' },
                          { module: 'Laboratuvar', usage: 65, users: 1851, color: '#10b981' },
                          { module: 'Eczane', usage: 58, users: 1651, color: '#f59e0b' },
                          { module: 'Muhasebe', usage: 42, users: 1196, color: '#ec4899' },
                          { module: 'Raporlar', usage: 38, users: 1082, color: '#06b6d4' },
                          { module: 'Ayarlar', usage: 25, users: 712, color: '#6b7280' }
                        ].map((item, index) => (
                          <div key={index} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '12px',
                            padding: '8px',
                            backgroundColor: 'white',
                            borderRadius: '6px',
                            border: '1px solid #e5e7eb'
                          }}>
                            <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{item.module}</div>
                            <div style={{ width: '50px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{item.usage}%</div>
                            <div style={{ width: '60px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{item.users}</div>
                            <div style={{ flex: 1, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                              <div style={{ 
                                width: `${item.usage}%`, 
                                height: '100%', 
                                backgroundColor: item.color,
                                borderRadius: '8px'
                              }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Günlük Kullanım Trendi
                      </h4>
                      <div style={{ 
                        padding: '20px', 
                        backgroundColor: 'white', 
                        borderRadius: '6px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', height: '120px', alignItems: 'end' }}>
                          {Array.from({ length: 7 }, (_, i) => {
                            const height = Math.random() * 80 + 20;
                            const isToday = i === 6;
                            return (
                              <div key={i} style={{
                                height: `${height}%`,
                                backgroundColor: isToday ? '#3b82f6' : '#e5e7eb',
                                borderRadius: '4px',
                                position: 'relative'
                              }}>
                                {isToday && (
                                  <div style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    fontSize: '10px',
                                    color: '#3b82f6',
                                    fontWeight: '600'
                                  }}>
                                    Bugün
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          marginTop: '8px',
                          fontSize: '12px',
                          color: '#6b7280'
                        }}>
                          <span>Pazartesi</span>
                          <span>Salı</span>
                          <span>Çarşamba</span>
                          <span>Perşembe</span>
                          <span>Cuma</span>
                          <span>Cumartesi</span>
                          <span>Pazar</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Kullanıcı Aktivite Analizi
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                      {[
                        { metric: 'Ortalama Oturum Süresi', value: '2.3 saat', color: '#3b82f6' },
                        { metric: 'En Aktif Saat', value: '09:00-11:00', color: '#10b981' },
                        { metric: 'Mobil Kullanım', value: '68%', color: '#8b5cf6' },
                        { metric: 'Masaüstü Kullanım', value: '32%', color: '#f59e0b' },
                        { metric: 'Günlük Ortalama İşlem', value: '156', color: '#ec4899' },
                        { metric: 'En Çok Kullanılan Özellik', value: 'Hasta Arama', color: '#06b6d4' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          padding: '16px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb',
                          textAlign: 'center'
                        }}>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.metric}</div>
                          <div style={{ fontSize: '18px', fontWeight: '700', color: item.color }}>{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'error_reports' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Hata Raporları
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#ef4444', marginBottom: '4px' }}>12</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Kritik Hata</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>34</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Uyarı</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>156</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Bilgi</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>98.2%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Çözüm Oranı</div>
                    </div>
                  </div>
                  
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    marginBottom: '20px'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Son Hata Kayıtları
                    </h4>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      {[
                        { time: '14:45', level: 'Kritik', module: 'Hasta Yönetimi', error: 'Veritabanı bağlantı hatası', status: 'Çözüldü', color: '#ef4444' },
                        { time: '14:32', level: 'Uyarı', module: 'Randevu Sistemi', error: 'Bellek kullanımı yüksek', status: 'İzleniyor', color: '#f59e0b' },
                        { time: '14:15', level: 'Bilgi', module: 'Laboratuvar', error: 'Yedekleme tamamlandı', status: 'Tamamlandı', color: '#3b82f6' },
                        { time: '13:58', level: 'Kritik', module: 'Eczane', error: 'Stok senkronizasyon hatası', status: 'Çözüldü', color: '#ef4444' },
                        { time: '13:45', level: 'Uyarı', module: 'Raporlar', error: 'PDF oluşturma gecikmesi', status: 'Çözüldü', color: '#f59e0b' },
                        { time: '13:30', level: 'Bilgi', module: 'Sistem', error: 'Güvenlik güncellemesi yüklendi', status: 'Tamamlandı', color: '#3b82f6' },
                        { time: '13:15', level: 'Uyarı', module: 'Muhasebe', error: 'Fatura oluşturma hatası', status: 'İzleniyor', color: '#f59e0b' },
                        { time: '13:00', level: 'Kritik', module: 'Doktor Paneli', error: 'Oturum yönetimi hatası', status: 'Çözüldü', color: '#ef4444' }
                      ].map((error, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '12px',
                          padding: '12px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb'
                        }}>
                          <div style={{ width: '60px', fontSize: '12px', color: '#6b7280' }}>{error.time}</div>
                          <div style={{ 
                            width: '60px', 
                            fontSize: '11px', 
                            color: error.color, 
                            backgroundColor: error.color + '20',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            textAlign: 'center',
                            fontWeight: '600'
                          }}>{error.level}</div>
                          <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{error.module}</div>
                          <div style={{ flex: 1, fontSize: '12px', color: '#6b7280' }}>{error.error}</div>
                          <div style={{ 
                            width: '80px', 
                            fontSize: '11px', 
                            color: error.status === 'Çözüldü' ? '#10b981' : error.status === 'İzleniyor' ? '#f59e0b' : '#3b82f6', 
                            backgroundColor: error.status === 'Çözüldü' ? '#10b98120' : error.status === 'İzleniyor' ? '#f59e0b20' : '#3b82f620',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            textAlign: 'center',
                            fontWeight: '600'
                          }}>{error.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Hata Analizi ve Çözüm İstatistikleri
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                      {[
                        { metric: 'Ortalama Çözüm Süresi', value: '2.3 saat', color: '#3b82f6' },
                        { metric: 'Kritik Hata Çözüm Oranı', value: '100%', color: '#10b981' },
                        { metric: 'Tekrarlayan Hata Oranı', value: '5.2%', color: '#f59e0b' },
                        { metric: 'Kullanıcı Etkilenme Oranı', value: '2.1%', color: '#ef4444' },
                        { metric: 'Sistem Kararlılık Skoru', value: '98.2%', color: '#10b981' },
                        { metric: 'Proaktif Hata Tespiti', value: '78%', color: '#8b5cf6' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          padding: '16px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb',
                          textAlign: 'center'
                        }}>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.metric}</div>
                          <div style={{ fontSize: '18px', fontWeight: '700', color: item.color, marginBottom: '4px' }}>{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'performance_metrics' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Performans Metrikleri
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>1.2s</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Ort. Yanıt Süresi</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>98.5%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Sistem Uptime</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>2,847</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Eş Zamanlı Kullanıcı</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>45GB</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Günlük Veri</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Sistem Performans Metrikleri
                      </h4>
                      <div style={{ display: 'grid', gap: '12px' }}>
                        {[
                          { metric: 'CPU Kullanımı', value: 45, max: 100, unit: '%', color: '#3b82f6' },
                          { metric: 'Bellek Kullanımı', value: 68, max: 100, unit: '%', color: '#8b5cf6' },
                          { metric: 'Disk Kullanımı', value: 32, max: 100, unit: '%', color: '#10b981' },
                          { metric: 'Ağ Trafiği', value: 78, max: 100, unit: '%', color: '#f59e0b' },
                          { metric: 'Veritabanı Bağlantıları', value: 156, max: 200, unit: '', color: '#ec4899' },
                          { metric: 'Aktif Oturumlar', value: 2847, max: 5000, unit: '', color: '#06b6d4' }
                        ].map((item, index) => (
                          <div key={index} style={{ 
                            padding: '12px',
                            backgroundColor: 'white',
                            borderRadius: '6px',
                            border: '1px solid #e5e7eb'
                          }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                              <span style={{ fontSize: '12px', color: '#6b7280' }}>{item.metric}</span>
                              <span style={{ fontSize: '12px', color: '#6b7280', fontWeight: '600' }}>{item.value}{item.unit}</span>
                            </div>
                            <div style={{ height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                              <div style={{ 
                                width: `${(item.value / item.max) * 100}%`, 
                                height: '100%', 
                                backgroundColor: item.color,
                                borderRadius: '4px'
                              }}></div>
                            </div>
                            <div style={{ fontSize: '10px', color: '#6b7280', marginTop: '4px', textAlign: 'right' }}>
                              {item.max}{item.unit} kapasite
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Performans Trend Analizi
                      </h4>
                      <div style={{ 
                        padding: '20px', 
                        backgroundColor: 'white', 
                        borderRadius: '6px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(24, 1fr)', gap: '2px', height: '100px', alignItems: 'end' }}>
                          {Array.from({ length: 24 }, (_, i) => {
                            const height = Math.random() * 80 + 20;
                            const isCurrentHour = i === 14;
                            return (
                              <div key={i} style={{
                                height: `${height}%`,
                                backgroundColor: isCurrentHour ? '#3b82f6' : '#e5e7eb',
                                borderRadius: '2px',
                                position: 'relative'
                              }}>
                                {isCurrentHour && (
                                  <div style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    fontSize: '10px',
                                    color: '#3b82f6',
                                    fontWeight: '600'
                                  }}>
                                    Şimdi
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          marginTop: '8px',
                          fontSize: '10px',
                          color: '#6b7280'
                        }}>
                          <span>00:00</span>
                          <span>06:00</span>
                          <span>12:00</span>
                          <span>18:00</span>
                          <span>24:00</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Performans Önerileri ve Optimizasyonlar
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                      {[
                        { category: 'Veritabanı Optimizasyonu', priority: 'Yüksek', impact: 'Yüksek', status: 'Planlandı', color: '#ef4444' },
                        { category: 'Bellek Yönetimi', priority: 'Orta', impact: 'Orta', status: 'Devam Ediyor', color: '#f59e0b' },
                        { category: 'Cache Stratejisi', priority: 'Yüksek', impact: 'Yüksek', status: 'Tamamlandı', color: '#10b981' },
                        { category: 'CDN Entegrasyonu', priority: 'Düşük', impact: 'Orta', status: 'Değerlendiriliyor', color: '#3b82f6' },
                        { category: 'Veritabanı İndeksleme', priority: 'Orta', impact: 'Yüksek', status: 'Planlandı', color: '#8b5cf6' },
                        { category: 'API Optimizasyonu', priority: 'Yüksek', impact: 'Orta', status: 'Devam Ediyor', color: '#ec4899' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          padding: '16px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb'
                        }}>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>{item.category}</div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <span style={{ fontSize: '12px', color: '#6b7280' }}>Öncelik: {item.priority}</span>
                            <span style={{ fontSize: '12px', color: '#6b7280' }}>Etki: {item.impact}</span>
                          </div>
                          <div style={{ 
                            fontSize: '11px', 
                            color: item.color, 
                            backgroundColor: item.color + '20',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            textAlign: 'center',
                            fontWeight: '600'
                          }}>{item.status}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'doctor_performance' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Doktor Performans Raporu
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>156</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Aktif Doktor</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>4.8</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Ort. Değerlendirme</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>2,847</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Hasta</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>98.2%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Memnuniyet Oranı</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        En Performanslı Doktorlar
                      </h4>
                      <div style={{ display: 'grid', gap: '8px' }}>
                        {[
                          { name: 'Dr. Ahmet Yılmaz', department: 'Kardiyoloji', patients: 245, rating: 4.9, color: '#10b981' },
                          { name: 'Dr. Ayşe Demir', department: 'Nöroloji', patients: 198, rating: 4.8, color: '#3b82f6' },
                          { name: 'Dr. Mehmet Kaya', department: 'Ortopedi', patients: 187, rating: 4.7, color: '#8b5cf6' },
                          { name: 'Dr. Fatma Özkan', department: 'Dermatoloji', patients: 176, rating: 4.6, color: '#f59e0b' },
                          { name: 'Dr. Ali Çelik', department: 'Gastroenteroloji', patients: 165, rating: 4.5, color: '#ec4899' },
                          { name: 'Dr. Zeynep Arslan', department: 'Göz Hastalıkları', patients: 154, rating: 4.4, color: '#06b6d4' }
                        ].map((doctor, index) => (
                          <div key={index} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '12px',
                            padding: '12px',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            border: '1px solid #e5e7eb'
                          }}>
                            <div style={{ width: '40px', height: '40px', backgroundColor: doctor.color, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '600', fontSize: '14px' }}>
                              {doctor.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '2px' }}>{doctor.name}</div>
                              <div style={{ fontSize: '12px', color: '#6b7280' }}>{doctor.department}</div>
                            </div>
                            <div style={{ textAlign: 'center', marginRight: '12px' }}>
                              <div style={{ fontSize: '14px', fontWeight: '600', color: doctor.color }}>{doctor.rating}</div>
                              <div style={{ fontSize: '10px', color: '#6b7280' }}>Puan</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                              <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>{doctor.patients}</div>
                              <div style={{ fontSize: '10px', color: '#6b7280' }}>Hasta</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Departman Performans Analizi
                      </h4>
                      <div style={{ display: 'grid', gap: '8px' }}>
                        {[
                          { department: 'Kardiyoloji', doctors: 24, patients: 1245, rating: 4.8, color: '#ef4444' },
                          { department: 'Nöroloji', doctors: 18, patients: 987, rating: 4.7, color: '#3b82f6' },
                          { department: 'Ortopedi', doctors: 22, patients: 1156, rating: 4.6, color: '#8b5cf6' },
                          { department: 'Dermatoloji', doctors: 15, patients: 743, rating: 4.5, color: '#10b981' },
                          { department: 'Gastroenteroloji', doctors: 20, patients: 892, rating: 4.4, color: '#f59e0b' },
                          { department: 'Göz Hastalıkları', doctors: 12, patients: 567, rating: 4.3, color: '#ec4899' }
                        ].map((dept, index) => (
                          <div key={index} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '12px',
                            padding: '12px',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            border: '1px solid #e5e7eb'
                          }}>
                            <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{dept.department}</div>
                            <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.doctors}</div>
                            <div style={{ width: '60px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.patients}</div>
                            <div style={{ width: '50px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.rating}</div>
                            <div style={{ flex: 1, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                              <div style={{ 
                                width: `${(dept.rating / 5) * 100}%`, 
                                height: '100%', 
                                backgroundColor: dept.color,
                                borderRadius: '8px'
                              }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Performans Metrikleri ve Analiz
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                      {[
                        { metric: 'Ortalama Hasta Sayısı', value: '18.2', color: '#3b82f6' },
                        { metric: 'Ortalama Değerlendirme', value: '4.8/5', color: '#10b981' },
                        { metric: 'En Yüksek Değerlendirme', value: '4.9/5', color: '#8b5cf6' },
                        { metric: 'En Düşük Değerlendirme', value: '4.2/5', color: '#f59e0b' },
                        { metric: 'Toplam Randevu', value: '2,847', color: '#ec4899' },
                        { metric: 'Ortalama Randevu Süresi', value: '25 dk', color: '#06b6d4' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          padding: '16px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb',
                          textAlign: 'center'
                        }}>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.metric}</div>
                          <div style={{ fontSize: '18px', fontWeight: '700', color: item.color }}>{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'appointment_analysis' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Randevu Analizi
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>2,847</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Randevu</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>2,156</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Tamamlanan</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>234</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Bekleyen</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#ef4444', marginBottom: '4px' }}>457</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>İptal Edilen</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Günlük Randevu Dağılımı
                      </h4>
                      <div style={{ 
                        padding: '20px', 
                        backgroundColor: 'white', 
                        borderRadius: '6px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', height: '120px', alignItems: 'end' }}>
                          {Array.from({ length: 7 }, (_, i) => {
                            const height = Math.random() * 80 + 20;
                            const isToday = i === 6;
                            const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
                            return (
                              <div key={i} style={{
                                height: `${height}%`,
                                backgroundColor: isToday ? '#3b82f6' : '#e5e7eb',
                                borderRadius: '4px',
                                position: 'relative'
                              }}>
                                {isToday && (
                                  <div style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    fontSize: '10px',
                                    color: '#3b82f6',
                                    fontWeight: '600'
                                  }}>
                                    Bugün
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          marginTop: '8px',
                          fontSize: '12px',
                          color: '#6b7280'
                        }}>
                          <span>Pazartesi</span>
                          <span>Salı</span>
                          <span>Çarşamba</span>
                          <span>Perşembe</span>
                          <span>Cuma</span>
                          <span>Cumartesi</span>
                          <span>Pazar</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Saatlik Randevu Analizi
                      </h4>
                      <div style={{ 
                        padding: '20px', 
                        backgroundColor: 'white', 
                        borderRadius: '6px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2px', height: '100px', alignItems: 'end' }}>
                          {Array.from({ length: 12 }, (_, i) => {
                            const height = Math.random() * 80 + 20;
                            const hour = i + 8;
                            const isPeakHour = hour >= 9 && hour <= 11;
                            return (
                              <div key={i} style={{
                                height: `${height}%`,
                                backgroundColor: isPeakHour ? '#ef4444' : '#e5e7eb',
                                borderRadius: '2px',
                                position: 'relative'
                              }}>
                                {isPeakHour && (
                                  <div style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    fontSize: '10px',
                                    color: '#ef4444',
                                    fontWeight: '600'
                                  }}>
                                    Yoğun
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          marginTop: '8px',
                          fontSize: '10px',
                          color: '#6b7280'
                        }}>
                          <span>08:00</span>
                          <span>10:00</span>
                          <span>12:00</span>
                          <span>14:00</span>
                          <span>16:00</span>
                          <span>18:00</span>
                          <span>20:00</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Randevu Durumu ve Analiz
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                      {[
                        { metric: 'Tamamlanma Oranı', value: '75.7%', color: '#10b981' },
                        { metric: 'İptal Oranı', value: '16.1%', color: '#ef4444' },
                        { metric: 'Ortalama Bekleme Süresi', value: '15 dk', color: '#f59e0b' },
                        { metric: 'En Yoğun Saat', value: '09:00-11:00', color: '#3b82f6' },
                        { metric: 'En Az Yoğun Saat', value: '14:00-16:00', color: '#8b5cf6' },
                        { metric: 'Ortalama Randevu Süresi', value: '25 dk', color: '#ec4899' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          padding: '16px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb',
                          textAlign: 'center'
                        }}>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.metric}</div>
                          <div style={{ fontSize: '18px', fontWeight: '700', color: item.color }}>{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'bed_occupancy' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Yatak Doluluk Raporu
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>450</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Toplam Yatak</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>387</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Dolu Yatak</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>63</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Boş Yatak</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>86%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Doluluk Oranı</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Departman Bazında Yatak Doluluk
                      </h4>
                      <div style={{ display: 'grid', gap: '8px' }}>
                        {[
                          { department: 'Kardiyoloji', total: 80, occupied: 72, available: 8, occupancy: 90, color: '#ef4444' },
                          { department: 'Nöroloji', total: 60, occupied: 54, available: 6, occupancy: 90, color: '#3b82f6' },
                          { department: 'Ortopedi', total: 70, occupied: 63, available: 7, occupancy: 90, color: '#8b5cf6' },
                          { department: 'Dermatoloji', total: 40, occupied: 32, available: 8, occupancy: 80, color: '#10b981' },
                          { department: 'Gastroenteroloji', total: 50, occupied: 38, available: 12, occupancy: 76, color: '#f59e0b' },
                          { department: 'Göz Hastalıkları', total: 30, occupied: 24, available: 6, occupancy: 80, color: '#ec4899' },
                          { department: 'Genel Cerrahi', total: 80, occupied: 68, available: 12, occupancy: 85, color: '#06b6d4' },
                          { department: 'İç Hastalıkları', total: 40, occupied: 36, available: 4, occupancy: 90, color: '#6b7280' }
                        ].map((dept, index) => (
                          <div key={index} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '12px',
                            padding: '12px',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            border: '1px solid #e5e7eb'
                          }}>
                            <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{dept.department}</div>
                            <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.total}</div>
                            <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.occupied}</div>
                            <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.available}</div>
                            <div style={{ width: '50px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.occupancy}%</div>
                            <div style={{ flex: 1, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                              <div style={{ 
                                width: `${dept.occupancy}%`, 
                                height: '100%', 
                                backgroundColor: dept.color,
                                borderRadius: '8px'
                              }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Yatak Doluluk Trendi
                      </h4>
                      <div style={{ 
                        padding: '20px', 
                        backgroundColor: 'white', 
                        borderRadius: '6px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', height: '120px', alignItems: 'end' }}>
                          {Array.from({ length: 7 }, (_, i) => {
                            const height = Math.random() * 80 + 20;
                            const isToday = i === 6;
                            return (
                              <div key={i} style={{
                                height: `${height}%`,
                                backgroundColor: isToday ? '#3b82f6' : '#e5e7eb',
                                borderRadius: '4px',
                                position: 'relative'
                              }}>
                                {isToday && (
                                  <div style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    fontSize: '10px',
                                    color: '#3b82f6',
                                    fontWeight: '600'
                                  }}>
                                    Bugün
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          marginTop: '8px',
                          fontSize: '12px',
                          color: '#6b7280'
                        }}>
                          <span>Pazartesi</span>
                          <span>Salı</span>
                          <span>Çarşamba</span>
                          <span>Perşembe</span>
                          <span>Cuma</span>
                          <span>Cumartesi</span>
                          <span>Pazar</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Yatak Yönetimi ve Analiz
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                      {[
                        { metric: 'Ortalama Yatakta Kalış Süresi', value: '3.2 gün', color: '#3b82f6' },
                        { metric: 'En Yüksek Doluluk Oranı', value: '92%', color: '#ef4444' },
                        { metric: 'En Düşük Doluluk Oranı', value: '76%', color: '#10b981' },
                        { metric: 'Günlük Ortalama Giriş', value: '45', color: '#8b5cf6' },
                        { metric: 'Günlük Ortalama Çıkış', value: '42', color: '#f59e0b' },
                        { metric: 'Yatak Dönüş Hızı', value: '2.8 gün', color: '#ec4899' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          padding: '16px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb',
                          textAlign: 'center'
                        }}>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.metric}</div>
                          <div style={{ fontSize: '18px', fontWeight: '700', color: item.color }}>{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {selectedReport.type === 'waiting_times' && (
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Bekleme Süreleri Analizi
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6', marginBottom: '4px' }}>15</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Ort. Bekleme (dk)</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginBottom: '4px' }}>8</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>En Kısa (dk)</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b', marginBottom: '4px' }}>45</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>En Uzun (dk)</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6', marginBottom: '4px' }}>92%</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>Zamanında Hizmet</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Departman Bazında Bekleme Süreleri
                      </h4>
                      <div style={{ display: 'grid', gap: '8px' }}>
                        {[
                          { department: 'Kardiyoloji', avgWait: 25, minWait: 15, maxWait: 45, color: '#ef4444' },
                          { department: 'Nöroloji', avgWait: 20, minWait: 10, maxWait: 35, color: '#3b82f6' },
                          { department: 'Ortopedi', avgWait: 18, minWait: 8, maxWait: 30, color: '#8b5cf6' },
                          { department: 'Dermatoloji', avgWait: 12, minWait: 5, maxWait: 20, color: '#10b981' },
                          { department: 'Gastroenteroloji', avgWait: 22, minWait: 12, maxWait: 40, color: '#f59e0b' },
                          { department: 'Göz Hastalıkları', avgWait: 10, minWait: 5, maxWait: 18, color: '#ec4899' },
                          { department: 'Genel Cerrahi', avgWait: 16, minWait: 8, maxWait: 28, color: '#06b6d4' },
                          { department: 'İç Hastalıkları', avgWait: 14, minWait: 6, maxWait: 25, color: '#6b7280' }
                        ].map((dept, index) => (
                          <div key={index} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '12px',
                            padding: '12px',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            border: '1px solid #e5e7eb'
                          }}>
                            <div style={{ width: '120px', fontSize: '12px', color: '#6b7280' }}>{dept.department}</div>
                            <div style={{ width: '50px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.avgWait}dk</div>
                            <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.minWait}dk</div>
                            <div style={{ width: '40px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.maxWait}dk</div>
                            <div style={{ flex: 1, height: '16px', backgroundColor: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                              <div style={{ 
                                width: `${(dept.avgWait / 45) * 100}%`, 
                                height: '100%', 
                                backgroundColor: dept.color,
                                borderRadius: '8px'
                              }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ 
                      padding: '20px', 
                      backgroundColor: '#f8fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb'
                    }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                        Saatlik Bekleme Süresi Analizi
                      </h4>
                      <div style={{ 
                        padding: '20px', 
                        backgroundColor: 'white', 
                        borderRadius: '6px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2px', height: '100px', alignItems: 'end' }}>
                          {Array.from({ length: 12 }, (_, i) => {
                            const height = Math.random() * 80 + 20;
                            const hour = i + 8;
                            const isPeakHour = hour >= 9 && hour <= 11;
                            return (
                              <div key={i} style={{
                                height: `${height}%`,
                                backgroundColor: isPeakHour ? '#ef4444' : '#e5e7eb',
                                borderRadius: '2px',
                                position: 'relative'
                              }}>
                                {isPeakHour && (
                                  <div style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    fontSize: '10px',
                                    color: '#ef4444',
                                    fontWeight: '600'
                                  }}>
                                    Yoğun
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          marginTop: '8px',
                          fontSize: '10px',
                          color: '#6b7280'
                        }}>
                          <span>08:00</span>
                          <span>10:00</span>
                          <span>12:00</span>
                          <span>14:00</span>
                          <span>16:00</span>
                          <span>18:00</span>
                          <span>20:00</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#f8fafc', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Bekleme Süresi Metrikleri ve Analiz
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                      {[
                        { metric: 'Ortalama Bekleme Süresi', value: '15 dk', color: '#3b82f6' },
                        { metric: 'Medyan Bekleme Süresi', value: '12 dk', color: '#8b5cf6' },
                        { metric: '95. Persentil Bekleme', value: '35 dk', color: '#f59e0b' },
                        { metric: 'Zamanında Hizmet Oranı', value: '92%', color: '#10b981' },
                        { metric: 'En Yoğun Saat', value: '09:00-11:00', color: '#ef4444' },
                        { metric: 'En Az Yoğun Saat', value: '14:00-16:00', color: '#06b6d4' }
                      ].map((item, index) => (
                        <div key={index} style={{ 
                          padding: '16px',
                          backgroundColor: 'white',
                          borderRadius: '8px',
                          border: '1px solid #e5e7eb',
                          textAlign: 'center'
                        }}>
                          <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.metric}</div>
                          <div style={{ fontSize: '18px', fontWeight: '700', color: item.color }}>{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Diğer rapor türleri için benzer yapılar eklenebilir */}
              {!['patient_demographic', 'admission', 'medication', 'laboratory', 'income_expense', 'monthly_performance', 'department_profitability', 'budget_analysis', 'security_logs', 'system_usage', 'error_reports', 'performance_metrics', 'doctor_performance', 'appointment_analysis', 'bed_occupancy', 'waiting_times'].includes(selectedReport.type) && (
                <div style={{ 
                  padding: '40px', 
                  textAlign: 'center', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>{selectedReport.icon}</div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
                    {selectedReport.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '20px' }}>
                    Bu rapor türü için detaylı veriler hazırlanıyor...
                  </p>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                    gap: '16px',
                    marginTop: '20px'
                  }}>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>--</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Veri Yükleniyor</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>--</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Analiz Yapılıyor</div>
                    </div>
                    <div className="minimal-card" style={{ padding: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>--</div>
                      <div style={{ fontSize: '12px', color: '#6b7280' }}>Rapor Hazırlanıyor</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Rapor İşlemleri */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              paddingTop: '20px',
              borderTop: '1px solid #e5e7eb'
            }}>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>
                Rapor Tarihi: {new Date().toLocaleString('tr-TR')}
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  onClick={() => {
                    alert('Rapor PDF olarak indiriliyor...');
                  }}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  📄 PDF İndir
                </button>
                <button 
                  onClick={() => {
                    alert('Rapor Excel olarak indiriliyor...');
                  }}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  📊 Excel İndir
                </button>
                <button 
                  onClick={() => {
                    alert('Rapor yazdırılıyor...');
                  }}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  🖨️ Yazdır
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Özet Rapor Oluştur Modal */}
      {showSummaryReport && (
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
            padding: '30px',
            maxWidth: '800px',
            width: '90%',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                📊 Özet Rapor Oluştur
              </h2>
              <button
                onClick={() => setShowSummaryReport(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#6b7280',
                  padding: '4px'
                }}
              >
                ×
              </button>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Rapor Parametreleri
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                    Rapor Türü
                  </label>
                  <select style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    backgroundColor: 'white'
                  }}>
                    <option value="comprehensive">Kapsamlı Özet Raporu</option>
                    <option value="financial">Finansal Özet</option>
                    <option value="operational">Operasyonel Özet</option>
                    <option value="performance">Performans Özeti</option>
                  </select>
                </div>
                
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                    Tarih Aralığı
                  </label>
                  <select style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    backgroundColor: 'white'
                  }}>
                    <option value="today">Bugün</option>
                    <option value="week">Bu Hafta</option>
                    <option value="month">Bu Ay</option>
                    <option value="quarter">Bu Çeyrek</option>
                    <option value="year">Bu Yıl</option>
                    <option value="custom">Özel Aralık</option>
                  </select>
                </div>
                
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                    Departman
                  </label>
                  <select style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    backgroundColor: 'white'
                  }}>
                    <option value="all">Tüm Departmanlar</option>
                    <option value="cardiology">Kardiyoloji</option>
                    <option value="neurology">Nöroloji</option>
                    <option value="orthopedics">Ortopedi</option>
                    <option value="dermatology">Dermatoloji</option>
                    <option value="gastroenterology">Gastroenteroloji</option>
                  </select>
                </div>
                
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                    Format
                  </label>
                  <select style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    backgroundColor: 'white'
                  }}>
                    <option value="pdf">PDF</option>
                    <option value="excel">Excel</option>
                    <option value="html">HTML</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                  Dahil Edilecek Bölümler
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
                  {[
                    'Hasta İstatistikleri',
                    'Doktor Performansı',
                    'Finansal Veriler',
                    'Yatak Doluluk Oranı',
                    'Randevu Analizi',
                    'Bekleme Süreleri',
                    'Güvenlik Logları',
                    'Sistem Performansı'
                  ].map((section, index) => (
                    <label key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#374151' }}>
                      <input type="checkbox" defaultChecked style={{ margin: 0 }} />
                      {section}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ 
              padding: '20px', 
              backgroundColor: '#f8fafc', 
              borderRadius: '8px',
              border: '1px solid #e5e7eb',
              marginBottom: '20px'
            }}>
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                Özet Rapor Önizleme
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
                {[
                  { title: 'Toplam Hasta', value: '2,847', color: '#3b82f6' },
                  { title: 'Aktif Doktor', value: '156', color: '#10b981' },
                  { title: 'Yatak Doluluk', value: '86%', color: '#8b5cf6' },
                  { title: 'Aylık Gelir', value: '₺125,000', color: '#f59e0b' },
                  { title: 'Randevu Sayısı', value: '2,156', color: '#ec4899' },
                  { title: 'Memnuniyet', value: '98.2%', color: '#06b6d4' }
                ].map((item, index) => (
                  <div key={index} style={{ 
                    padding: '12px',
                    backgroundColor: 'white',
                    borderRadius: '6px',
                    border: '1px solid #e5e7eb',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.title}</div>
                    <div style={{ fontSize: '16px', fontWeight: '600', color: item.color }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>
                Rapor Tarihi: {new Date().toLocaleString('tr-TR')}
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  onClick={generateSummaryReport}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <BarChart3 size={16} />
                  Rapor Oluştur
                </button>
                <button 
                  onClick={() => setShowSummaryReport(false)}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  İptal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Oluşturulan Rapor Modal */}
      {showGeneratedReport && generatedReport && (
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
            padding: '30px',
            maxWidth: '1000px',
            width: '95%',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                📊 {generatedReport.title}
              </h2>
              <button
                onClick={() => setShowGeneratedReport(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#6b7280',
                  padding: '4px'
                }}
              >
                ×
              </button>
            </div>

            {/* Rapor Başlık Bilgileri */}
            <div style={{ 
              padding: '20px', 
              backgroundColor: '#f8fafc', 
              borderRadius: '8px',
              border: '1px solid #e5e7eb',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Rapor Tarihi</div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>{generatedReport.generatedAt}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Dönem</div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>{generatedReport.period}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Departman</div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>{generatedReport.department}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Format</div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>{generatedReport.format}</div>
                </div>
              </div>
            </div>

            {/* Ana Metrikler */}
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Ana Metrikler
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
                {[
                  { title: 'Toplam Hasta', value: generatedReport.summary.totalPatients.toLocaleString(), color: '#3b82f6' },
                  { title: 'Aktif Doktor', value: generatedReport.summary.activeDoctors, color: '#10b981' },
                  { title: 'Yatak Doluluk', value: `${generatedReport.summary.bedOccupancy}%`, color: '#8b5cf6' },
                  { title: 'Aylık Gelir', value: `₺${generatedReport.summary.monthlyRevenue.toLocaleString()}`, color: '#f59e0b' },
                  { title: 'Randevu Sayısı', value: generatedReport.summary.totalAppointments.toLocaleString(), color: '#ec4899' },
                  { title: 'Memnuniyet', value: `${generatedReport.summary.satisfactionRate}%`, color: '#06b6d4' },
                  { title: 'Ort. Bekleme', value: `${generatedReport.summary.averageWaitingTime} dk`, color: '#ef4444' },
                  { title: 'Sistem Uptime', value: `${generatedReport.summary.systemUptime}%`, color: '#6b7280' }
                ].map((item, index) => (
                  <div key={index} style={{ 
                    padding: '16px',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>{item.title}</div>
                    <div style={{ fontSize: '18px', fontWeight: '700', color: item.color }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detaylı Veriler */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '20px' }}>
              {/* Hasta İstatistikleri */}
              <div style={{ 
                padding: '20px', 
                backgroundColor: '#f8fafc', 
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                  Hasta İstatistikleri
                </h4>
                <div style={{ display: 'grid', gap: '8px' }}>
                  {[
                    { label: 'Yeni Hasta', value: generatedReport.details.patientStats.newPatients, color: '#10b981' },
                    { label: 'Taburcu', value: generatedReport.details.patientStats.dischargedPatients, color: '#3b82f6' },
                    { label: 'Yatan Hasta', value: generatedReport.details.patientStats.currentInpatients, color: '#8b5cf6' },
                    { label: 'Acil Vaka', value: generatedReport.details.patientStats.emergencyCases, color: '#ef4444' }
                  ].map((item, index) => (
                    <div key={index} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      padding: '8px 0',
                      borderBottom: index < 3 ? '1px solid #e5e7eb' : 'none'
                    }}>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>{item.label}</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: item.color }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Doktor Performansı */}
              <div style={{ 
                padding: '20px', 
                backgroundColor: '#f8fafc', 
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                  Doktor Performansı
                </h4>
                <div style={{ display: 'grid', gap: '8px' }}>
                  {[
                    { label: 'Ort. Değerlendirme', value: `${generatedReport.details.doctorPerformance.averageRating}/5`, color: '#10b981' },
                    { label: 'Toplam Konsültasyon', value: generatedReport.details.doctorPerformance.totalConsultations, color: '#3b82f6' },
                    { label: 'Ort. Konsültasyon Süresi', value: `${generatedReport.details.doctorPerformance.averageConsultationTime} dk`, color: '#8b5cf6' },
                    { label: 'En İyi Performans', value: generatedReport.details.doctorPerformance.topPerformer, color: '#f59e0b' }
                  ].map((item, index) => (
                    <div key={index} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      padding: '8px 0',
                      borderBottom: index < 3 ? '1px solid #e5e7eb' : 'none'
                    }}>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>{item.label}</span>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: item.color }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Finansal Veriler */}
              <div style={{ 
                padding: '20px', 
                backgroundColor: '#f8fafc', 
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                  Finansal Veriler
                </h4>
                <div style={{ display: 'grid', gap: '8px' }}>
                  {[
                    { label: 'Toplam Gelir', value: `₺${generatedReport.details.financialData.totalRevenue.toLocaleString()}`, color: '#10b981' },
                    { label: 'Toplam Gider', value: `₺${generatedReport.details.financialData.totalExpenses.toLocaleString()}`, color: '#ef4444' },
                    { label: 'Net Kar', value: `₺${generatedReport.details.financialData.netProfit.toLocaleString()}`, color: '#3b82f6' },
                    { label: 'Kar Marjı', value: `%${generatedReport.details.financialData.profitMargin}`, color: '#8b5cf6' }
                  ].map((item, index) => (
                    <div key={index} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      padding: '8px 0',
                      borderBottom: index < 3 ? '1px solid #e5e7eb' : 'none'
                    }}>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>{item.label}</span>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: item.color }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Operasyonel Metrikler */}
              <div style={{ 
                padding: '20px', 
                backgroundColor: '#f8fafc', 
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                  Operasyonel Metrikler
                </h4>
                <div style={{ display: 'grid', gap: '8px' }}>
                  {[
                    { label: 'Yatak Kullanımı', value: `%${generatedReport.details.operationalMetrics.bedUtilization}`, color: '#8b5cf6' },
                    { label: 'Ort. Yatış Süresi', value: `${generatedReport.details.operationalMetrics.averageStay} gün`, color: '#3b82f6' },
                    { label: 'Randevu Tamamlama', value: `%${generatedReport.details.operationalMetrics.appointmentCompletion}`, color: '#10b981' },
                    { label: 'İptal Oranı', value: `%${generatedReport.details.operationalMetrics.cancellationRate}`, color: '#ef4444' }
                  ].map((item, index) => (
                    <div key={index} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      padding: '8px 0',
                      borderBottom: index < 3 ? '1px solid #e5e7eb' : 'none'
                    }}>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>{item.label}</span>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: item.color }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Grafikler */}
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                Grafik Analizleri
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {/* Günlük Randevu Grafiği */}
                <div style={{ 
                  padding: '20px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                    Günlük Randevu Dağılımı
                  </h4>
                  <div style={{ 
                    padding: '20px', 
                    backgroundColor: 'white', 
                    borderRadius: '6px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', height: '120px', alignItems: 'end' }}>
                      {generatedReport.charts.dailyAppointments.map((value, index) => (
                        <div key={index} style={{
                          height: `${(value / 70) * 100}%`,
                          backgroundColor: '#3b82f6',
                          borderRadius: '4px',
                          position: 'relative'
                        }}></div>
                      ))}
                    </div>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      marginTop: '8px',
                      fontSize: '10px',
                      color: '#6b7280'
                    }}>
                      <span>Pzt</span>
                      <span>Sal</span>
                      <span>Çar</span>
                      <span>Per</span>
                      <span>Cum</span>
                      <span>Cmt</span>
                      <span>Paz</span>
                    </div>
                  </div>
                </div>

                {/* Departman Performansı */}
                <div style={{ 
                  padding: '20px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                    Departman Performansı
                  </h4>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    {generatedReport.charts.departmentPerformance.map((dept, index) => (
                      <div key={index} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '12px',
                        padding: '8px',
                        backgroundColor: 'white',
                        borderRadius: '6px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ width: '100px', fontSize: '12px', color: '#6b7280' }}>{dept.name}</div>
                        <div style={{ width: '50px', fontSize: '12px', color: '#6b7280', textAlign: 'center' }}>{dept.value}%</div>
                        <div style={{ flex: 1, height: '12px', backgroundColor: '#e5e7eb', borderRadius: '6px', overflow: 'hidden' }}>
                          <div style={{ 
                            width: `${dept.value}%`, 
                            height: '100%', 
                            backgroundColor: dept.color,
                            borderRadius: '6px'
                          }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Rapor İşlemleri */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>
                Rapor ID: #{generatedReport.id} | Oluşturulma: {generatedReport.generatedAt}
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  onClick={() => {
                    alert('Rapor PDF olarak indiriliyor...');
                  }}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  📄 PDF İndir
                </button>
                <button 
                  onClick={() => {
                    alert('Rapor Excel olarak indiriliyor...');
                  }}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  📊 Excel İndir
                </button>
                <button 
                  onClick={() => {
                    alert('Rapor yazdırılıyor...');
                  }}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  🖨️ Yazdır
                </button>
                <button 
                  onClick={() => setShowGeneratedReport(false)}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tüm Aktiviteler Modal */}
      {showAllActivities && (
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
            width: '90%',
            maxWidth: '1000px',
            maxHeight: '80vh',
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            {/* Modal Header */}
            <div style={{
              padding: '24px',
              borderBottom: '1px solid #e5e7eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Activity size={24} color="#3b82f6" />
                <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                  Tüm Aktiviteler
                </h2>
              </div>
              <button
                onClick={() => setShowAllActivities(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#6b7280',
                  padding: '4px'
                }}
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div style={{ padding: '24px', maxHeight: '60vh', overflowY: 'auto' }}>
              {/* Filtreler */}
              <div style={{ 
                display: 'flex', 
                gap: '16px', 
                marginBottom: '24px',
                flexWrap: 'wrap',
                alignItems: 'center'
              }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>
                    Filtre:
                  </label>
                  <select
                    value={activityFilter}
                    onChange={(e) => setActivityFilter(e.target.value)}
                    style={{
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      backgroundColor: 'white'
                    }}
                  >
                    <option value="all">Tümü</option>
                    <option value="appointment">Randevular</option>
                    <option value="alert">Uyarılar</option>
                    <option value="approval">Onaylar</option>
                    <option value="revenue">Gelir</option>
                    <option value="patient">Hasta</option>
                    <option value="surgery">Ameliyat</option>
                    <option value="lab">Laboratuvar</option>
                    <option value="discharge">Taburcu</option>
                    <option value="emergency">Acil</option>
                    <option value="maintenance">Bakım</option>
                    <option value="training">Eğitim</option>
                    <option value="inventory">Envanter</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flex: 1 }}>
                  <label style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>
                    Ara:
                  </label>
                  <input
                    type="text"
                    value={activitySearchTerm}
                    onChange={(e) => setActivitySearchTerm(e.target.value)}
                    placeholder="Aktivite ara..."
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>

              {/* Aktivite Listesi */}
              <div>
                {allActivities
                  .filter(activity => {
                    if (activityFilter !== 'all' && activity.type !== activityFilter) {
                      return false;
                    }
                    if (activitySearchTerm && !activity.message.toLowerCase().includes(activitySearchTerm.toLowerCase())) {
                      return false;
                    }
                    return true;
                  })
                  .sort((a, b) => b.timestamp - a.timestamp)
                  .map(activity => (
                    <div key={activity.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '16px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      marginBottom: '12px',
                      backgroundColor: '#f9fafb'
                    }}>
                      <div style={{
                        backgroundColor: `${getIconAndColor(activity.type).color}20`,
                        color: getIconAndColor(activity.type).color,
                        padding: '8px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {React.createElement(getIconAndColor(activity.type).icon, { size: 20 })}
                      </div>
                      
                      <div style={{ flex: 1 }}>
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '12px',
                          marginBottom: '4px'
                        }}>
                          <span style={{ 
                            fontSize: '14px', 
                            fontWeight: '500', 
                            color: '#1f2937' 
                          }}>
                            {activity.message}
                          </span>
                          <span style={{
                            backgroundColor: activity.priority === 'high' ? '#fef2f2' : 
                                           activity.priority === 'medium' ? '#fffbeb' : '#f0f9ff',
                            color: activity.priority === 'high' ? '#dc2626' : 
                                   activity.priority === 'medium' ? '#d97706' : '#2563eb',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '500'
                          }}>
                            {activity.priority === 'high' ? 'Yüksek' : 
                             activity.priority === 'medium' ? 'Orta' : 'Normal'}
                          </span>
                        </div>
                        
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '16px',
                          fontSize: '12px',
                          color: '#6b7280'
                        }}>
                          <span>{activity.time}</span>
                          <span>•</span>
                          <span>{activity.department}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerPanel;
