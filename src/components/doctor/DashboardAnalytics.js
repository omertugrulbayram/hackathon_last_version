import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Modal } from 'react-bootstrap';
import FamilyHistoryPanel from './FamilyHistoryPanel';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Activity, 
  AlertTriangle, 
  CheckCircle,
  Calendar,
  Pill,
  Heart,
  Brain,
  Dna,
  Eye
} from 'lucide-react';

// Chart.js kayıt
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const DashboardAnalytics = ({ patient, allPatients, onFamilyHistoryClick, onVisualDiagnosisClick }) => {
  const [dashboardData, setDashboardData] = useState({
    patientStats: {},
    medicationTrends: [],
    labResults: [],
    appointmentStats: [],
    healthMetrics: []
  });
  
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAiAnalysis, setShowAiAnalysis] = useState(false);
  const [showFamilyHistory, setShowFamilyHistory] = useState(false);
  const [drilldownOpen, setDrilldownOpen] = useState(false);
  const [drilldownTitle, setDrilldownTitle] = useState('');
  const [drilldownPatients, setDrilldownPatients] = useState([]);

  // Not: Aşağıdaki yardımcılar, mevcut veriyi daha iyi yüzeylemek için
  // hesaplanmış alanlar üretir. Bence kısa sürede yüksek değer sağlar.
  const calculateRiskScore = (p) => {
    let score = 0;
    if (p?.chronicDiseases?.length > 2) score += 3;
    else if (p?.chronicDiseases?.length > 0) score += 1;
    if ((p?.medications?.length || 0) > 5) score += 2;
    else if ((p?.medications?.length || 0) > 2) score += 1;
    if ((p?.age || 0) > 65) score += 2;
    else if ((p?.age || 0) > 50) score += 1;
    return score;
  };

  const getAllDiseases = (patientsList) => {
    const set = new Set();
    (patientsList || []).forEach(p => (p.chronicDiseases || []).forEach(d => set.add(d)));
    return Array.from(set);
  };

  const getTopDiseases = (patientsList, limit = 8) => {
    const freq = {};
    (patientsList || []).forEach(p => (p.chronicDiseases || []).forEach(d => { freq[d] = (freq[d] || 0) + 1; }));
    return Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([d]) => d);
  };

  const getTopPatientsByRisk = (patientsList, limit = 8) => {
    return (patientsList || [])
      .slice()
      .sort((a, b) => calculateRiskScore(b) - calculateRiskScore(a))
      .slice(0, limit);
  };

  const openDiseaseDrilldown = (disease, patientsList) => {
    const list = (patientsList || []).filter(p => (p.chronicDiseases || []).includes(disease));
    setDrilldownTitle(`${disease} • İlgili Hastalar (${list.length})`);
    setDrilldownPatients(list);
    setDrilldownOpen(true);
  };

  const openSegmentDrilldown = (title, filterFn, patientsList) => {
    const list = (patientsList || []).filter(filterFn);
    setDrilldownTitle(`${title} • Hastalar (${list.length})`);
    setDrilldownPatients(list);
    setDrilldownOpen(true);
  };

  // Dashboard verileri - hasta seçili/seçili değil durumuna göre
  useEffect(() => {
    if (patient) {
      // Hasta seçiliyse - hasta-spesifik veriler
      const patientData = {
        patientStats: {
          totalMedications: patient.medications?.length || 0,
          chronicDiseases: patient.chronicDiseases?.length || 0,
          riskLevel: calculateRiskLevel(patient),
          lastVisit: patient.lastVisit || 'Bilinmiyor'
        },
        medicationTrends: generatePatientMedicationTrends(patient),
        labResults: generatePatientLabResults(patient),
        appointmentStats: generatePatientAppointmentStats(patient),
        healthMetrics: generatePatientHealthMetrics(patient)
      };
      setDashboardData(patientData);
    } else {
      // Hasta seçili değilse - genel hastane verileri
      const hospitalData = {
        patientStats: {
          totalPatients: allPatients?.length || 150,
          activePatients: Math.floor((allPatients?.length || 150) * 0.8),
          newPatients: Math.floor((allPatients?.length || 150) * 0.1),
          criticalPatients: Math.floor((allPatients?.length || 150) * 0.05)
        },
        medicationTrends: generateHospitalMedicationTrends(),
        labResults: generateHospitalLabResults(),
        appointmentStats: generateHospitalAppointmentStats(),
        healthMetrics: generateHospitalHealthMetrics(allPatients)
      };
      setDashboardData(hospitalData);
    }
  }, [patient, allPatients]);

  // Yardımcı fonksiyonlar
  const calculateRiskLevel = (patient) => {
    let riskScore = 0;
    if (patient.chronicDiseases?.length > 2) riskScore += 3;
    else if (patient.chronicDiseases?.length > 0) riskScore += 1;
    
    if (patient.medications?.length > 5) riskScore += 2;
    else if (patient.medications?.length > 2) riskScore += 1;
    
    if (patient.age > 65) riskScore += 2;
    else if (patient.age > 50) riskScore += 1;
    
    if (riskScore >= 5) return 'Yüksek';
    if (riskScore >= 3) return 'Orta';
    return 'Düşük';
  };

  const generatePatientMedicationTrends = (patient) => {
    // Son 6 ay için hasta-spesifik ilaç trendleri
    const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran'];
    return months.map((month, index) => ({
      month,
      prescriptions: Math.floor(Math.random() * 10) + (patient.medications?.length || 0),
      interactions: Math.floor(Math.random() * 3)
    }));
  };

  const generatePatientLabResults = (patient) => {
    // Hasta-spesifik lab sonuçları
    const tests = ['Kan Sayımı', 'Biyokimya', 'Karaciğer', 'Böbrek'];
    return tests.map(test => ({
      test,
      normal: Math.floor(Math.random() * 20) + 70,
      abnormal: Math.floor(Math.random() * 10) + 5
    }));
  };

  const generatePatientAppointmentStats = (patient) => {
    // Hasta-spesifik randevu istatistikleri
    const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
    return days.map(day => ({
      day,
      appointments: Math.floor(Math.random() * 3) + 1,
      completed: Math.floor(Math.random() * 2) + 1
    }));
  };

  const generatePatientHealthMetrics = (patient) => {
    return [
      { 
        metric: 'Yaş', 
        value: patient.age?.toString() || 'Bilinmiyor', 
        unit: 'yaş', 
        trend: 'stable', 
        change: '0' 
      },
      { 
        metric: 'Kronik Hastalık', 
        value: patient.chronicDiseases?.length?.toString() || '0', 
        unit: 'adet', 
        trend: patient.chronicDiseases?.length > 2 ? 'up' : 'down', 
        change: patient.chronicDiseases?.length > 2 ? '+1' : '-1' 
      },
      { 
        metric: 'Aktif İlaç', 
        value: patient.medications?.length?.toString() || '0', 
        unit: 'adet', 
        trend: 'stable', 
        change: '0' 
      },
      { 
        metric: 'Risk Seviyesi', 
        value: calculateRiskLevel(patient), 
        unit: '', 
        trend: calculateRiskLevel(patient) === 'Yüksek' ? 'up' : 'down', 
        change: calculateRiskLevel(patient) === 'Yüksek' ? '+1' : '-1' 
      }
    ];
  };

  // Genel hastane analizleri için yardımcı fonksiyonlar
  const generateHospitalMedicationTrends = () => {
    const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran'];
    return months.map((month, index) => ({
      month,
      prescriptions: Math.floor(Math.random() * 50) + 40,
      interactions: Math.floor(Math.random() * 10) + 5
    }));
  };

  const generateHospitalLabResults = () => {
    const tests = ['Kan Sayımı', 'Biyokimya', 'Karaciğer', 'Böbrek'];
    return tests.map(test => ({
      test,
      normal: Math.floor(Math.random() * 20) + 70,
      abnormal: Math.floor(Math.random() * 10) + 5
    }));
  };

  const generateHospitalAppointmentStats = () => {
    const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
    return days.map(day => ({
      day,
      appointments: Math.floor(Math.random() * 20) + 10,
      completed: Math.floor(Math.random() * 15) + 8
    }));
  };

  const generateHospitalHealthMetrics = (allPatients) => {
    const totalPatients = allPatients?.length || 150;
    const avgAge = allPatients?.reduce((sum, p) => sum + (p.age || 0), 0) / totalPatients || 45;
    const chronicDiseaseCount = allPatients?.reduce((sum, p) => sum + (p.chronicDiseases?.length || 0), 0) || 0;
    const avgMedications = allPatients?.reduce((sum, p) => sum + (p.medications?.length || 0), 0) / totalPatients || 3;
    
    return [
      { 
        metric: 'Ortalama Yaş', 
        value: avgAge.toFixed(1), 
        unit: 'yaş', 
        trend: 'up', 
        change: '+2.1' 
      },
      { 
        metric: 'Kronik Hastalık', 
        value: Math.floor(chronicDiseaseCount / totalPatients * 100), 
        unit: '%', 
        trend: 'down', 
        change: '-5.2' 
      },
      { 
        metric: 'Ort. İlaç Sayısı', 
        value: avgMedications.toFixed(1), 
        unit: 'adet', 
        trend: 'stable', 
        change: '0' 
      },
      { 
        metric: 'Randevu Tamamlama', 
        value: '94', 
        unit: '%', 
        trend: 'up', 
        change: '+1.8' 
      }
    ];
  };

  // AI Analiz fonksiyonu
  const performAIAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simüle edilmiş AI analizi (gerçek uygulamada API çağrısı yapılabilir)
    setTimeout(() => {
      const analysis = generateAIAnalysis(dashboardData, patient, allPatients);
      setAiAnalysis(analysis);
      setIsAnalyzing(false);
      setShowAiAnalysis(true);
    }, 2000);
  };

  // AI analiz verilerini oluştur
  const generateAIAnalysis = (data, selectedPatient, allPatients) => {
    const criticalFindings = [];
    const recommendations = [];
    const trends = [];
    const alerts = [];

    // Kritik bulgular analizi
    if (data.healthMetrics) {
      data.healthMetrics.forEach(metric => {
        if (metric.metric === 'İlaç Etkileşimi' && parseInt(metric.value) > 10) {
          criticalFindings.push({
            type: 'warning',
            title: 'Yüksek İlaç Etkileşimi Riski',
            description: `${metric.value} ilaç etkileşimi tespit edildi. Hasta güvenliği için acil inceleme gerekli.`,
            priority: 'high'
          });
        }
        
        if (metric.metric === 'Kronik Hastalık' && parseFloat(metric.value) > 70) {
          criticalFindings.push({
            type: 'info',
            title: 'Yüksek Kronik Hastalık Oranı',
            description: `Hastaların %${metric.value}'i kronik hastalığa sahip. Önleyici tedbirler artırılmalı.`,
            priority: 'medium'
          });
        }
      });
    }

    // Reçete trendleri analizi
    if (data.medicationTrends && data.medicationTrends.length > 0) {
      const recentPrescriptions = data.medicationTrends.slice(-3);
      const avgPrescriptions = recentPrescriptions.reduce((sum, item) => sum + item.prescriptions, 0) / recentPrescriptions.length;
      
      if (avgPrescriptions > 50) {
        trends.push({
          type: 'trending_up',
          title: 'Reçete Artış Trendi',
          description: `Son 3 ayda ortalama ${avgPrescriptions.toFixed(1)} reçete yazıldı. Bu yüksek bir oran.`,
          impact: 'positive'
        });
      }

      const recentInteractions = recentPrescriptions.reduce((sum, item) => sum + item.interactions, 0);
      if (recentInteractions > 5) {
        alerts.push({
          type: 'alert',
          title: 'İlaç Etkileşimi Uyarısı',
          description: `Son 3 ayda ${recentInteractions} ilaç etkileşimi kaydedildi.`,
          action: 'Reçete yazarken dikkatli olun'
        });
      }
    }

    // Lab sonuçları analizi
    if (data.labResults && data.labResults.length > 0) {
      data.labResults.forEach(lab => {
        const abnormalRate = (lab.abnormal / (lab.normal + lab.abnormal)) * 100;
        if (abnormalRate > 20) {
          criticalFindings.push({
            type: 'error',
            title: `${lab.test} Anormal Sonuç Oranı Yüksek`,
            description: `${lab.test} testlerinde %${abnormalRate.toFixed(1)} anormal sonuç. Detaylı inceleme gerekli.`,
            priority: 'high'
          });
        }
      });
    }

    // Randevu analizi
    if (data.appointmentStats && data.appointmentStats.length > 0) {
      const totalAppointments = data.appointmentStats.reduce((sum, day) => sum + day.appointments, 0);
      const completedAppointments = data.appointmentStats.reduce((sum, day) => sum + day.completed, 0);
      const completionRate = (completedAppointments / totalAppointments) * 100;
      
      if (completionRate < 90) {
        recommendations.push({
          type: 'improvement',
          title: 'Randevu Tamamlama Oranını Artırın',
          description: `Mevcut tamamlama oranı %${completionRate.toFixed(1)}. Hedef %95 olmalı.`,
          action: 'Hasta iletişimini güçlendirin'
        });
      }
    }

    // Genel öneriler
    recommendations.push({
      type: 'general',
      title: 'Hasta Takip Önerisi',
      description: 'Kronik hastalar için düzenli kontroller planlayın.',
      action: '3 aylık takip randevuları oluşturun'
    });

    recommendations.push({
      type: 'technology',
      title: 'Dijital Sağlık Entegrasyonu',
      description: 'Hasta verilerini dijital platformlarla entegre edin.',
      action: 'Telemedicine seçeneklerini değerlendirin'
    });

    return {
      summary: {
        totalFindings: criticalFindings.length,
        totalRecommendations: recommendations.length,
        totalTrends: trends.length,
        totalAlerts: alerts.length,
        analysisDate: new Date().toLocaleString('tr-TR')
      },
      criticalFindings,
      recommendations,
      trends,
      alerts,
      overallAssessment: {
        riskLevel: criticalFindings.filter(f => f.priority === 'high').length > 0 ? 'Yüksek' : 'Orta',
        priority: criticalFindings.length > 3 ? 'Acil' : 'Normal',
        nextSteps: [
          'Kritik bulguları inceleyin',
          'Önerileri uygulayın',
          'Hasta takibini güçlendirin'
        ]
      }
    };
  };

  // Grafik verileri
  const medicationChartData = {
    labels: dashboardData.medicationTrends.map(item => item.month),
    datasets: [
      {
        label: 'Reçete Sayısı',
        data: dashboardData.medicationTrends.map(item => item.prescriptions),
        borderColor: 'rgb(13, 110, 253)',
        backgroundColor: 'rgba(13, 110, 253, 0.1)',
        tension: 0.4
      },
      {
        label: 'İlaç Etkileşimi',
        data: dashboardData.medicationTrends.map(item => item.interactions),
        borderColor: 'rgb(220, 53, 69)',
        backgroundColor: 'rgba(220, 53, 69, 0.1)',
        tension: 0.4
      }
    ]
  };

  const appointmentChartData = {
    labels: dashboardData.appointmentStats.map(item => item.day),
    datasets: [
      {
        label: 'Planlanan Randevular',
        data: dashboardData.appointmentStats.map(item => item.appointments),
        backgroundColor: 'rgba(13, 110, 253, 0.8)',
      },
      {
        label: 'Tamamlanan Randevular',
        data: dashboardData.appointmentStats.map(item => item.completed),
        backgroundColor: 'rgba(25, 135, 84, 0.8)',
      }
    ]
  };

  const labResultsChartData = {
    labels: dashboardData.labResults.map(item => item.test),
    datasets: [
      {
        label: 'Normal Sonuçlar',
        data: dashboardData.labResults.map(item => item.normal),
        backgroundColor: [
          'rgba(25, 135, 84, 0.8)',
          'rgba(13, 110, 253, 0.8)',
          'rgba(253, 126, 20, 0.8)',
          'rgba(13, 202, 240, 0.8)'
        ],
      },
      {
        label: 'Anormal Sonuçlar',
        data: dashboardData.labResults.map(item => item.abnormal),
        backgroundColor: [
          'rgba(220, 53, 69, 0.8)',
          'rgba(108, 117, 125, 0.8)',
          'rgba(255, 193, 7, 0.8)',
          'rgba(111, 66, 193, 0.8)'
        ],
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Hasta Veri Analizi'
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      }
    }
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? 
      <TrendingUp size={16} className="text-success" /> : 
      <TrendingDown size={16} className="text-danger" />;
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-success' : 'text-danger';
  };

  return (
    <>
    <div className="gov-card">
      <div className="gov-card-header">
        <div className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">
            <Brain size={16} style={{ marginRight: '5px' }} />
            {patient ? `${patient.name} ${patient.surname} - Hasta Analitik Dashboard` : 'Genel Hastane Analitik Dashboard'}
          </h6>
          <div className="d-flex gap-2">
            {patient && (
              <button
                className="btn btn-info btn-sm"
                onClick={() => {
                  console.log('Aile Geçmişi butonuna tıklandı');
                  setShowFamilyHistory(true);
                }}
                style={{
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  border: 'none',
                  color: 'white',
                  fontWeight: '600',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                }}
              >
                <Users size={16} className="me-2" />
                Aile Geçmişi
              </button>
            )}
            {patient && onVisualDiagnosisClick && (
              <button
                className="btn btn-warning btn-sm"
                onClick={() => onVisualDiagnosisClick()}
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  border: 'none',
                  color: 'white',
                  fontWeight: '600',
                  boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(245, 158, 11, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(245, 158, 11, 0.3)';
                }}
              >
                <Eye size={16} className="me-2" />
                Görsel Tanı
              </button>
            )}
            <button
              className="btn btn-primary btn-sm"
              onClick={performAIAnalysis}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <Brain size={16} className="me-2" />
                  Analiz Ediliyor...
                </>
              ) : (
                <>
                  <Brain size={16} className="me-2" />
                  AI Analiz
                </>
              )}
            </button>
            {aiAnalysis && (
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => setShowAiAnalysis(true)}
              >
                <Activity size={16} className="me-2" />
                Analiz Sonuçları
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="gov-card-body">
        {/* KPI Kartları - Hasta seçili/seçili değil durumuna göre */}
        <div className="row mb-4">
          {patient ? (
            // Hasta seçiliyse - hasta-spesifik KPI'lar
            <>
              <div className="col-md-3">
                <div className="gov-card">
                  <div className="gov-card-body text-center">
                    <Pill size={32} className="text-primary mb-2" />
                    <h4 className="mb-1">{dashboardData.patientStats.totalMedications}</h4>
                    <p className="mb-0 text-muted">Aktif İlaç</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="gov-card">
                  <div className="gov-card-body text-center">
                    <Heart size={32} className="text-danger mb-2" />
                    <h4 className="mb-1">{dashboardData.patientStats.chronicDiseases}</h4>
                    <p className="mb-0 text-muted">Kronik Hastalık</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="gov-card">
                  <div className="gov-card-body text-center">
                    <AlertTriangle size={32} className="text-warning mb-2" />
                    <h4 className="mb-1">{dashboardData.patientStats.riskLevel}</h4>
                    <p className="mb-0 text-muted">Risk Seviyesi</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="gov-card">
                  <div className="gov-card-body text-center">
                    <Calendar size={32} className="text-info mb-2" />
                    <h4 className="mb-1">{dashboardData.patientStats.lastVisit}</h4>
                    <p className="mb-0 text-muted">Son Ziyaret</p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            // Hasta seçili değilse - genel hastane KPI'ları
            <>
              <div className="col-md-3">
                <div className="gov-card">
                  <div className="gov-card-body text-center">
                    <Users size={32} className="text-primary mb-2" />
                    <h4 className="mb-1">{dashboardData.patientStats.totalPatients}</h4>
                    <p className="mb-0 text-muted">Toplam Hasta</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="gov-card">
                  <div className="gov-card-body text-center">
                    <Activity size={32} className="text-success mb-2" />
                    <h4 className="mb-1">{dashboardData.patientStats.activePatients}</h4>
                    <p className="mb-0 text-muted">Aktif Hasta</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="gov-card">
                  <div className="gov-card-body text-center">
                    <AlertTriangle size={32} className="text-warning mb-2" />
                    <h4 className="mb-1">{dashboardData.patientStats.criticalPatients}</h4>
                    <p className="mb-0 text-muted">Kritik Hasta</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="gov-card">
                  <div className="gov-card-body text-center">
                    <CheckCircle size={32} className="text-info mb-2" />
                    <h4 className="mb-1">{dashboardData.patientStats.newPatients}</h4>
                    <p className="mb-0 text-muted">Yeni Hasta</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Sağlık Metrikleri */}
        <div className="row mb-4">
          {dashboardData.healthMetrics.map((metric, index) => (
            <div key={index} className="col-md-3">
              <div className="gov-card">
                <div className="gov-card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <h6 className="mb-1">{metric.metric}</h6>
                      <h4 className="mb-0">{metric.value} {metric.unit}</h4>
                    </div>
                    <div className="text-end">
                      {getTrendIcon(metric.trend)}
                      <small className={`d-block ${getTrendColor(metric.trend)}`}>
                        {metric.change}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Grafikler */}
        <div className="row">
          {/* İlaç Trendleri */}
          <div className="col-md-6 mb-4">
            <div className="gov-card">
              <div className="gov-card-header">
                <h6 className="mb-0">
                  <Pill size={16} style={{ marginRight: '5px' }} />
                  {patient ? `${patient.name} ${patient.surname} - İlaç Trendleri` : 'Hastane İlaç Trendleri'}
                </h6>
              </div>
              <div className="gov-card-body">
                <Line data={medicationChartData} options={chartOptions} />
              </div>
            </div>
          </div>

          {/* Randevu İstatistikleri */}
          <div className="col-md-6 mb-4">
            <div className="gov-card">
              <div className="gov-card-header">
                <h6 className="mb-0">
                  <Calendar size={16} style={{ marginRight: '5px' }} />
                  {patient ? `${patient.name} ${patient.surname} - Haftalık Randevular` : 'Hastane Haftalık Randevular'}
                </h6>
              </div>
              <div className="gov-card-body">
                <Bar data={appointmentChartData} options={chartOptions} />
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Lab Sonuçları Dağılımı */}
          <div className="col-md-6 mb-4">
            <div className="gov-card">
              <div className="gov-card-header">
                <h6 className="mb-0">
                  <Activity size={16} style={{ marginRight: '5px' }} />
                  {patient ? `${patient.name} ${patient.surname} - Lab Sonuçları` : 'Hastane Lab Sonuçları'}
                </h6>
              </div>
              <div className="gov-card-body">
                <Doughnut data={labResultsChartData} options={doughnutOptions} />
              </div>
            </div>
          </div>

          {/* Sağlık Metrikleri */}
          <div className="col-md-6 mb-4">
            <div className="gov-card">
              <div className="gov-card-header">
                <h6 className="mb-0">
                  <Heart size={16} style={{ marginRight: '5px' }} />
                  {patient ? `${patient.name} ${patient.surname} - Sağlık Metrikleri` : 'Hastane Sağlık Metrikleri'}
                </h6>
              </div>
              <div className="gov-card-body">
                <div className="text-center py-4">
                  <div className="row">
                    <div className="col-6">
                      <div className="gov-stat">
                        <div className="gov-stat-value">25%</div>
                        <div className="gov-stat-label">0-30 Yaş</div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="gov-stat">
                        <div className="gov-stat-value">35%</div>
                        <div className="gov-stat-label">31-50 Yaş</div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="gov-stat">
                        <div className="gov-stat-value">30%</div>
                        <div className="gov-stat-label">51-70 Yaş</div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="gov-stat">
                        <div className="gov-stat-value">10%</div>
                        <div className="gov-stat-label">70+ Yaş</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Matrisi (Hastalık x Hasta) */}
        {!patient && (
          <div className="gov-card mb-4">
            <div className="gov-card-header">
              <h6 className="mb-0">Risk Matrisi (Hastalık x Hasta)</h6>
            </div>
            <div className="gov-card-body" style={{ overflowX: 'auto' }}>
              {(() => {
                const topDiseases = getTopDiseases(allPatients, 8);
                const topPatients = getTopPatientsByRisk(allPatients, 8);
                return (
                  <table className="gov-table" style={{ minWidth: '720px' }}>
                    <thead>
                      <tr>
                        <th>Hastalık</th>
                        {topPatients.map(p => (
                          <th key={p.id} title={`${p.name} ${p.surname}`}>
                            {p.name?.[0]}{p.surname?.[0]}
                          </th>
                        ))}
                        <th>Toplam</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topDiseases.map(disease => {
                        const rowPatients = topPatients.map(p => (p.chronicDiseases || []).includes(disease));
                        const total = (allPatients || []).filter(p => (p.chronicDiseases || []).includes(disease)).length;
                        return (
                          <tr key={disease}>
                            <td style={{ cursor: 'pointer' }} onClick={() => openDiseaseDrilldown(disease, allPatients)}>
                              {disease}
                            </td>
                            {rowPatients.map((has, idx) => (
                              <td key={idx} onClick={() => openDiseaseDrilldown(disease, allPatients)} style={{ cursor: 'pointer' }}>
                                <div style={{
                                  height: '14px',
                                  borderRadius: '4px',
                                  backgroundColor: has ? 'rgba(220,53,69,0.75)' : 'rgba(229,231,235,0.8)'
                                }} />
                              </td>
                            ))}
                            <td>
                              <span className="badge bg-danger" style={{ cursor: 'pointer' }} onClick={() => openDiseaseDrilldown(disease, allPatients)}>
                                {total}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                );
              })()}
            </div>
          </div>
        )}

        {/* Hasta Segmentleri */}
        {!patient && (
          <div className="row mb-4">
            {(() => {
              const patientsList = allPatients || [];
              const highRisk = patientsList.filter(p => calculateRiskScore(p) >= 5);
              const mediumRisk = patientsList.filter(p => calculateRiskScore(p) >= 3 && calculateRiskScore(p) < 5);
              const lowRisk = patientsList.filter(p => calculateRiskScore(p) < 3);
              const polypharmacy = patientsList.filter(p => (p.medications?.length || 0) >= 5);
              const elderly = patientsList.filter(p => (p.age || 0) >= 65);
              const segments = [
                { title: 'Yüksek Risk', count: highRisk.length, color: 'danger', onClick: () => openSegmentDrilldown('Yüksek Risk', p => calculateRiskScore(p) >= 5, patientsList) },
                { title: 'Orta Risk', count: mediumRisk.length, color: 'warning', onClick: () => openSegmentDrilldown('Orta Risk', p => calculateRiskScore(p) >= 3 && calculateRiskScore(p) < 5, patientsList) },
                { title: 'Düşük Risk', count: lowRisk.length, color: 'success', onClick: () => openSegmentDrilldown('Düşük Risk', p => calculateRiskScore(p) < 3, patientsList) },
                { title: 'Çoklu İlaç Kullanımı', count: polypharmacy.length, color: 'primary', onClick: () => openSegmentDrilldown('Çoklu İlaç Kullanımı', p => (p.medications?.length || 0) >= 5, patientsList) },
                { title: 'Yaşlı Hastalar (65+)', count: elderly.length, color: 'secondary', onClick: () => openSegmentDrilldown('Yaşlı Hastalar (65+)', p => (p.age || 0) >= 65, patientsList) },
              ];
              return segments.map((seg, i) => (
                <div className="col-md-3 mb-3" key={i}>
                  <div className="gov-card" style={{ cursor: 'pointer' }} onClick={seg.onClick}>
                    <div className="gov-card-body text-center">
                      <div className={`badge bg-${seg.color} mb-2`}>{seg.title}</div>
                      <h3 className="mb-0">{seg.count}</h3>
                    </div>
                  </div>
                </div>
              ));
            })()}
          </div>
        )}

        {/* Özet Tablo */}
        <div className="gov-card">
          <div className="gov-card-header">
            <h6 className="mb-0">Haftalık Özet</h6>
          </div>
          <div className="gov-card-body">
            <div className="table-responsive">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Kategori</th>
                    <th>Bu Hafta</th>
                    <th>Geçen Hafta</th>
                    <th>Değişim</th>
                    <th>Trend</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Yeni Hasta</td>
                    <td>15</td>
                    <td>12</td>
                    <td>+3</td>
                    <td><TrendingUp size={16} className="text-success" /></td>
                  </tr>
                  <tr>
                    <td>Randevu</td>
                    <td>86</td>
                    <td>92</td>
                    <td>-6</td>
                    <td><TrendingDown size={16} className="text-danger" /></td>
                  </tr>
                  <tr>
                    <td>Reçete</td>
                    <td>58</td>
                    <td>55</td>
                    <td>+3</td>
                    <td><TrendingUp size={16} className="text-success" /></td>
                  </tr>
                  <tr>
                    <td>Lab Testi</td>
                    <td>42</td>
                    <td>38</td>
                    <td>+4</td>
                    <td><TrendingUp size={16} className="text-success" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* AI Analiz Modal */}
      {showAiAnalysis && aiAnalysis && (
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
            maxWidth: '1200px',
            maxHeight: '90vh',
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            {/* Modal Header */}
            <div style={{
              padding: '24px',
              borderBottom: '1px solid #e5e7eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#f8fafc'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Brain size={24} color="#3b82f6" />
                <div>
                  <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                    AI Analiz Sonuçları
                  </h2>
                  <p style={{ fontSize: '14px', color: '#6b7280', margin: '4px 0 0 0' }}>
                    Analiz Tarihi: {aiAnalysis.summary.analysisDate}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAiAnalysis(false)}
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
            <div style={{ padding: '24px', maxHeight: '70vh', overflowY: 'auto' }}>
              {/* Özet Kartları */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                <div style={{ padding: '16px', backgroundColor: '#fef2f2', borderRadius: '8px', border: '1px solid #fecaca' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <AlertTriangle size={20} color="#dc2626" />
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#dc2626' }}>Kritik Bulgular</span>
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#dc2626' }}>
                    {aiAnalysis.summary.totalFindings}
                  </div>
                </div>
                
                <div style={{ padding: '16px', backgroundColor: '#f0f9ff', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <CheckCircle size={20} color="#2563eb" />
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#2563eb' }}>Öneriler</span>
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#2563eb' }}>
                    {aiAnalysis.summary.totalRecommendations}
                  </div>
                </div>
                
                <div style={{ padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <TrendingUp size={20} color="#16a34a" />
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#16a34a' }}>Trendler</span>
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#16a34a' }}>
                    {aiAnalysis.summary.totalTrends}
                  </div>
                </div>
                
                <div style={{ padding: '16px', backgroundColor: '#fffbeb', borderRadius: '8px', border: '1px solid #fed7aa' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Activity size={20} color="#d97706" />
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#d97706' }}>Uyarılar</span>
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '700', color: '#d97706' }}>
                    {aiAnalysis.summary.totalAlerts}
                  </div>
                </div>
              </div>

              {/* Genel Değerlendirme */}
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Genel Değerlendirme
                </h3>
                <div style={{ 
                  padding: '20px', 
                  backgroundColor: aiAnalysis.overallAssessment.riskLevel === 'Yüksek' ? '#fef2f2' : '#f0f9ff',
                  borderRadius: '8px',
                  border: `1px solid ${aiAnalysis.overallAssessment.riskLevel === 'Yüksek' ? '#fecaca' : '#bae6fd'}`
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <span style={{ 
                      padding: '4px 12px', 
                      borderRadius: '20px', 
                      fontSize: '12px', 
                      fontWeight: '600',
                      backgroundColor: aiAnalysis.overallAssessment.riskLevel === 'Yüksek' ? '#dc2626' : '#2563eb',
                      color: 'white'
                    }}>
                      {aiAnalysis.overallAssessment.riskLevel} Risk
                    </span>
                    <span style={{ 
                      padding: '4px 12px', 
                      borderRadius: '20px', 
                      fontSize: '12px', 
                      fontWeight: '600',
                      backgroundColor: aiAnalysis.overallAssessment.priority === 'Acil' ? '#dc2626' : '#16a34a',
                      color: 'white'
                    }}>
                      {aiAnalysis.overallAssessment.priority} Öncelik
                    </span>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
                      Sonraki Adımlar:
                    </h4>
                    <ul style={{ margin: 0, paddingLeft: '20px' }}>
                      {aiAnalysis.overallAssessment.nextSteps.map((step, index) => (
                        <li key={index} style={{ fontSize: '14px', color: '#374151', marginBottom: '4px' }}>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Kritik Bulgular */}
              {aiAnalysis.criticalFindings.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Kritik Bulgular
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {aiAnalysis.criticalFindings.map((finding, index) => (
                      <div key={index} style={{
                        padding: '16px',
                        backgroundColor: finding.type === 'error' ? '#fef2f2' : 
                                       finding.type === 'warning' ? '#fffbeb' : '#f0f9ff',
                        borderRadius: '8px',
                        border: `1px solid ${finding.type === 'error' ? '#fecaca' : 
                                               finding.type === 'warning' ? '#fed7aa' : '#bae6fd'}`
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                          {finding.type === 'error' ? <AlertTriangle size={16} color="#dc2626" /> :
                           finding.type === 'warning' ? <AlertTriangle size={16} color="#d97706" /> :
                           <Activity size={16} color="#2563eb" />}
                          <span style={{ 
                            fontSize: '14px', 
                            fontWeight: '600', 
                            color: finding.type === 'error' ? '#dc2626' : 
                                   finding.type === 'warning' ? '#d97706' : '#2563eb'
                          }}>
                            {finding.title}
                          </span>
                          <span style={{
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '500',
                            backgroundColor: finding.priority === 'high' ? '#fef2f2' : '#f0f9ff',
                            color: finding.priority === 'high' ? '#dc2626' : '#2563eb'
                          }}>
                            {finding.priority === 'high' ? 'Yüksek' : 'Orta'} Öncelik
                          </span>
                        </div>
                        <p style={{ fontSize: '14px', color: '#374151', margin: 0 }}>
                          {finding.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Öneriler */}
              {aiAnalysis.recommendations.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Öneriler
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {aiAnalysis.recommendations.map((rec, index) => (
                      <div key={index} style={{
                        padding: '16px',
                        backgroundColor: '#f8fafc',
                        borderRadius: '8px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                          <CheckCircle size={16} color="#16a34a" />
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                            {rec.title}
                          </span>
                        </div>
                        <p style={{ fontSize: '14px', color: '#374151', margin: '0 0 8px 0' }}>
                          {rec.description}
                        </p>
                        <div style={{ 
                          padding: '8px 12px', 
                          backgroundColor: '#f0f9ff', 
                          borderRadius: '6px',
                          fontSize: '12px',
                          color: '#2563eb',
                          fontWeight: '500'
                        }}>
                          💡 {rec.action}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Trendler */}
              {aiAnalysis.trends.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Trend Analizi
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {aiAnalysis.trends.map((trend, index) => (
                      <div key={index} style={{
                        padding: '16px',
                        backgroundColor: trend.impact === 'positive' ? '#f0fdf4' : '#fef2f2',
                        borderRadius: '8px',
                        border: `1px solid ${trend.impact === 'positive' ? '#bbf7d0' : '#fecaca'}`
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                          <TrendingUp size={16} color={trend.impact === 'positive' ? '#16a34a' : '#dc2626'} />
                          <span style={{ 
                            fontSize: '14px', 
                            fontWeight: '600', 
                            color: trend.impact === 'positive' ? '#16a34a' : '#dc2626'
                          }}>
                            {trend.title}
                          </span>
                        </div>
                        <p style={{ fontSize: '14px', color: '#374151', margin: 0 }}>
                          {trend.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Uyarılar */}
              {aiAnalysis.alerts.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    Uyarılar
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {aiAnalysis.alerts.map((alert, index) => (
                      <div key={index} style={{
                        padding: '16px',
                        backgroundColor: '#fffbeb',
                        borderRadius: '8px',
                        border: '1px solid #fed7aa'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                          <AlertTriangle size={16} color="#d97706" />
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#d97706' }}>
                            {alert.title}
                          </span>
                        </div>
                        <p style={{ fontSize: '14px', color: '#374151', margin: '0 0 8px 0' }}>
                          {alert.description}
                        </p>
                        <div style={{ 
                          padding: '8px 12px', 
                          backgroundColor: '#fef3c7', 
                          borderRadius: '6px',
                          fontSize: '12px',
                          color: '#92400e',
                          fontWeight: '500'
                        }}>
                          ⚠️ {alert.action}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Aile Geçmişi Modal */}
      {showFamilyHistory && patient && (
        <Modal 
          show={showFamilyHistory} 
          onHide={() => setShowFamilyHistory(false)} 
          size="xl"
          centered
        >
          <Modal.Header 
            closeButton 
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none'
            }}
          >
            <Modal.Title style={{ 
              fontWeight: '700',
              fontSize: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <Users size={24} />
              {patient.name} {patient.surname} - Aile Geçmişi
            </Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ padding: '0' }}>
            <FamilyHistoryPanel patient={patient} />
          </Modal.Body>
        </Modal>
      )}
    </div>

    {/* Drill-down Modal */}
    {drilldownOpen && (
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1050
      }}>
        <div style={{ backgroundColor: '#fff', borderRadius: '10px', width: '90%', maxWidth: '900px', maxHeight: '85vh', overflow: 'hidden' }}>
          <div style={{ padding: '16px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
            <h5 style={{ margin: 0 }}>{drilldownTitle}</h5>
            <button className="btn btn-sm btn-outline-secondary" onClick={() => setDrilldownOpen(false)}>Kapat</button>
          </div>
          <div style={{ padding: '16px', overflowY: 'auto', maxHeight: '75vh' }}>
            <div className="table-responsive">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th>Hasta</th>
                    <th>Yaş</th>
                    <th>Kronik Hastalık</th>
                    <th>İlaç</th>
                    <th>Risk Skoru</th>
                  </tr>
                </thead>
                <tbody>
                  {drilldownPatients.map(p => (
                    <tr key={p.id}>
                      <td>{p.name} {p.surname}</td>
                      <td>{p.age}</td>
                      <td>{p.chronicDiseases?.length || 0}</td>
                      <td>{p.medications?.length || 0}</td>
                      <td>{calculateRiskScore(p)}</td>
                    </tr>
                  ))}
                  {drilldownPatients.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center text-muted">Kayıt bulunamadı</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default DashboardAnalytics;
