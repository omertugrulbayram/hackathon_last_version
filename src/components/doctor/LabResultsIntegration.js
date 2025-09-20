import React, { useState, useEffect } from 'react';
import { Activity, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Download, Eye, Calendar, Brain, BarChart3, Target, Zap, FileText, Clock, Shield, User } from 'lucide-react';

const LabResultsIntegration = ({ patient, onLabResultUpdate }) => {
  const [labResults, setLabResults] = useState([]);
  const [selectedTest, setSelectedTest] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAiAnalysis, setShowAiAnalysis] = useState(false);

  // Örnek lab sonuçları verileri
  useEffect(() => {
    const sampleLabResults = [
      {
        id: 1,
        date: '2024-01-15',
        testName: 'Kan Sayımı (Hemogram)',
        results: [
          { parameter: 'Hemoglobin', value: '14.2', unit: 'g/dL', normalRange: '12-16', status: 'normal' },
          { parameter: 'Hematokrit', value: '42.5', unit: '%', normalRange: '36-46', status: 'normal' },
          { parameter: 'Lökosit', value: '8500', unit: '/μL', normalRange: '4000-10000', status: 'normal' },
          { parameter: 'Trombosit', value: '320000', unit: '/μL', normalRange: '150000-450000', status: 'normal' }
        ],
        doctor: 'Dr. Ahmet Yılmaz',
        notes: 'Rutin kontrol',
        status: 'completed',
        patientId: patient?.id
      },
      {
        id: 2,
        date: '2024-01-10',
        testName: 'Biyokimya Paneli',
        results: [
          { parameter: 'Glukoz', value: '95', unit: 'mg/dL', normalRange: '70-100', status: 'normal' },
          { parameter: 'Kolesterol', value: '220', unit: 'mg/dL', normalRange: '<200', status: 'high' },
          { parameter: 'HDL', value: '45', unit: 'mg/dL', normalRange: '>40', status: 'normal' },
          { parameter: 'LDL', value: '145', unit: 'mg/dL', normalRange: '<100', status: 'high' },
          { parameter: 'Trigliserit', value: '180', unit: 'mg/dL', normalRange: '<150', status: 'high' }
        ],
        doctor: 'Dr. Mehmet Kaya',
        notes: 'Kardiyovasküler risk değerlendirmesi',
        status: 'completed',
        patientId: patient?.id
      },
      {
        id: 3,
        date: '2024-01-08',
        testName: 'Karaciğer Fonksiyon Testleri',
        results: [
          { parameter: 'ALT', value: '35', unit: 'U/L', normalRange: '<40', status: 'normal' },
          { parameter: 'AST', value: '28', unit: 'U/L', normalRange: '<40', status: 'normal' },
          { parameter: 'Bilirubin Total', value: '1.2', unit: 'mg/dL', normalRange: '<1.2', status: 'normal' },
          { parameter: 'Albumin', value: '4.2', unit: 'g/dL', normalRange: '3.5-5.0', status: 'normal' }
        ],
        doctor: 'Dr. Ayşe Demir',
        notes: 'Karaciğer sağlığı kontrolü',
        status: 'completed',
        patientId: patient?.id
      },
      {
        id: 4,
        date: '2024-01-05',
        testName: 'Böbrek Fonksiyon Testleri',
        results: [
          { parameter: 'Kreatinin', value: '1.1', unit: 'mg/dL', normalRange: '0.6-1.2', status: 'normal' },
          { parameter: 'BUN', value: '18', unit: 'mg/dL', normalRange: '7-20', status: 'normal' },
          { parameter: 'GFR', value: '85', unit: 'mL/min/1.73m²', normalRange: '>90', status: 'low' }
        ],
        doctor: 'Dr. Fatma Özkan',
        notes: 'Böbrek fonksiyon takibi',
        status: 'completed',
        patientId: patient?.id
      }
    ];
    setLabResults(sampleLabResults);
  }, [patient]);

  // AI Lab Analizi
  const performAILabAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simüle edilmiş AI analizi
    setTimeout(() => {
      const analysis = generateAILabAnalysis(labResults, patient);
      setAiAnalysis(analysis);
      setIsAnalyzing(false);
      setShowAiAnalysis(true);
    }, 2000);
  };

  // AI lab analiz verilerini oluştur
  const generateAILabAnalysis = (results, patient) => {
    const criticalFindings = [];
    const recommendations = [];
    const trends = [];
    const alerts = [];

    // Anormal sonuçları analiz et
    const abnormalResults = results.flatMap(result => 
      result.results.filter(r => r.status !== 'normal')
    );

    // Kritik bulgular
    abnormalResults.forEach(result => {
      if (result.status === 'high') {
        criticalFindings.push({
          type: 'warning',
          title: `${result.parameter} Yüksek`,
          description: `${result.parameter} değeri ${result.value} ${result.unit} olarak ölçülmüş. Normal aralık: ${result.normalRange}`,
          priority: 'high',
          parameter: result.parameter,
          value: result.value,
          normalRange: result.normalRange
        });
      } else if (result.status === 'low') {
        criticalFindings.push({
          type: 'info',
          title: `${result.parameter} Düşük`,
          description: `${result.parameter} değeri ${result.value} ${result.unit} olarak ölçülmüş. Normal aralık: ${result.normalRange}`,
          priority: 'medium',
          parameter: result.parameter,
          value: result.value,
          normalRange: result.normalRange
        });
      }
    });

    // Kolesterol analizi
    const cholesterolResult = results.find(r => r.testName.includes('Biyokimya'));
    if (cholesterolResult) {
      const cholesterol = cholesterolResult.results.find(r => r.parameter === 'Kolesterol');
      const ldl = cholesterolResult.results.find(r => r.parameter === 'LDL');
      const hdl = cholesterolResult.results.find(r => r.parameter === 'HDL');
      
      if (cholesterol && cholesterol.status === 'high') {
        recommendations.push({
          type: 'lifestyle',
          title: 'Kolesterol Yönetimi',
          description: 'Toplam kolesterol değeriniz yüksek. Kalp sağlığınız için önlemler alınmalı.',
          action: 'Düşük kolesterol diyeti, düzenli egzersiz ve doktor kontrolü önerilir.',
          priority: 'high'
        });
      }
    }

    // Böbrek fonksiyonu analizi
    const kidneyResult = results.find(r => r.testName.includes('Böbrek'));
    if (kidneyResult) {
      const gfr = kidneyResult.results.find(r => r.parameter === 'GFR');
      if (gfr && gfr.status === 'low') {
        recommendations.push({
          type: 'medical',
          title: 'Böbrek Fonksiyonu Takibi',
          description: 'GFR değeriniz düşük. Böbrek fonksiyonlarınız yakından takip edilmeli.',
          action: 'Nefroloji konsültasyonu ve düzenli takip önerilir.',
          priority: 'high'
        });
      }
    }

    // Genel öneriler
    if (abnormalResults.length > 3) {
      recommendations.push({
        type: 'general',
        title: 'Kapsamlı Sağlık Değerlendirmesi',
        description: 'Birden fazla anormal sonuç tespit edildi.',
        action: 'Detaylı sağlık taraması ve uzman konsültasyonu önerilir.',
        priority: 'medium'
      });
    }

    // Trend analizi
    const recentResults = results.filter(r => 
      new Date(r.date) >= new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    );
    
    if (recentResults.length > 0) {
      trends.push({
        type: 'recent',
        title: 'Son 30 Gün İçinde Testler',
        description: `${recentResults.length} test yapılmış. Hasta takibi aktif.`,
        impact: 'positive'
      });
    }

    // Uyarılar
    if (abnormalResults.length > 0) {
      alerts.push({
        type: 'abnormal',
        title: 'Anormal Sonuç Uyarısı',
        description: `${abnormalResults.length} anormal sonuç tespit edildi.`,
        action: 'Doktor ile görüşme planlanmalı'
      });
    }

    return {
      summary: {
        totalTests: results.length,
        abnormalCount: abnormalResults.length,
        criticalCount: criticalFindings.filter(f => f.priority === 'high').length,
        recommendationsCount: recommendations.length,
        analysisDate: new Date().toLocaleString('tr-TR')
      },
      criticalFindings,
      recommendations,
      trends,
      alerts,
      overallAssessment: {
        riskLevel: criticalFindings.filter(f => f.priority === 'high').length > 0 ? 'Yüksek' : 'Orta',
        priority: abnormalResults.length > 3 ? 'Acil' : 'Normal',
        nextSteps: [
          'Anormal sonuçları inceleyin',
          'Gerekli konsültasyonları planlayın',
          'Hasta takibini güçlendirin'
        ]
      }
    };
  };

  const testTypes = [
    { value: 'all', label: 'Tümü', count: labResults.length },
    { value: 'blood', label: 'Kan Testleri', count: labResults.filter(r => r.testName.includes('Kan')).length },
    { value: 'biochemistry', label: 'Biyokimya', count: labResults.filter(r => r.testName.includes('Biyokimya')).length },
    { value: 'liver', label: 'Karaciğer', count: labResults.filter(r => r.testName.includes('Karaciğer')).length },
    { value: 'kidney', label: 'Böbrek', count: labResults.filter(r => r.testName.includes('Böbrek')).length }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'normal':
        return <CheckCircle size={16} className="text-success" />;
      case 'high':
        return <TrendingUp size={16} className="text-danger" />;
      case 'low':
        return <TrendingDown size={16} className="text-warning" />;
      default:
        return <AlertTriangle size={16} className="text-info" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal':
        return 'gov-badge-success';
      case 'high':
        return 'gov-badge-danger';
      case 'low':
        return 'gov-badge-warning';
      default:
        return 'gov-badge-info';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'normal':
        return 'Normal';
      case 'high':
        return 'Yüksek';
      case 'low':
        return 'Düşük';
      default:
        return 'Bilinmiyor';
    }
  };

  const filteredResults = filterType === 'all' 
    ? labResults 
    : labResults.filter(result => {
        switch (filterType) {
          case 'blood':
            return result.testName.includes('Kan');
          case 'biochemistry':
            return result.testName.includes('Biyokimya');
          case 'liver':
            return result.testName.includes('Karaciğer');
          case 'kidney':
            return result.testName.includes('Böbrek');
          default:
            return true;
        }
      });

  const abnormalResults = labResults.flatMap(result => 
    result.results.filter(r => r.status !== 'normal')
  );

  const recentResults = labResults.filter(result => 
    new Date(result.date) >= new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  );

  const handleViewDetails = (result) => {
    setSelectedTest(result);
    setShowModal(true);
  };

  return (
    <div className="gov-card" style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderRadius: '16px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      border: 'none'
    }}>
      <div className="gov-card-header" style={{ 
        background: 'rgba(255,255,255,0.1)', 
        borderBottom: '1px solid rgba(255,255,255,0.2)',
        borderRadius: '16px 16px 0 0'
      }}>
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '12px',
              padding: '12px',
              marginRight: '16px'
            }}>
              <Activity size={24} color="white" />
            </div>
            <div>
              <h4 className="mb-0" style={{ fontWeight: '700', fontSize: '24px' }}>
                Lab Sonuçları
              </h4>
              <p className="mb-0" style={{ opacity: 0.9, fontSize: '14px' }}>
                {patient?.name} {patient?.surname} - Detaylı Analiz
              </p>
            </div>
          </div>
          <div className="d-flex gap-2">
            <button 
              className="btn btn-light btn-sm"
              onClick={performAILabAnalysis}
              disabled={isAnalyzing}
              style={{ 
                borderRadius: '8px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              {isAnalyzing ? (
                <>
                  <Brain size={16} />
                  Analiz Ediliyor...
                </>
              ) : (
                <>
                  <Brain size={16} />
                  AI Analiz
                </>
              )}
            </button>
            {aiAnalysis && (
              <button 
                className="btn btn-outline-light btn-sm"
                onClick={() => setShowAiAnalysis(true)}
                style={{ 
                  borderRadius: '8px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <BarChart3 size={16} />
                Analiz Sonuçları
              </button>
            )}
            <button className="btn btn-outline-light btn-sm" style={{ borderRadius: '8px' }}>
              <Download size={16} />
              Rapor İndir
            </button>
          </div>
        </div>
      </div>
      <div className="gov-card-body" style={{ 
        background: 'rgba(255,255,255,0.95)', 
        color: '#333',
        borderRadius: '0 0 16px 16px',
        padding: '32px'
      }}>
        {/* Modern İstatistik Kartları */}
        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '24px',
              borderRadius: '16px',
              textAlign: 'center',
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
            }}>
              <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
                {labResults.length}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9, fontWeight: '600' }}>
                Toplam Test
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div style={{
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              color: 'white',
              padding: '24px',
              borderRadius: '16px',
              textAlign: 'center',
              boxShadow: '0 8px 25px rgba(240, 147, 251, 0.3)'
            }}>
              <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
                {recentResults.length}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9, fontWeight: '600' }}>
                Son 30 Gün
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div style={{
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              color: 'white',
              padding: '24px',
              borderRadius: '16px',
              textAlign: 'center',
              boxShadow: '0 8px 25px rgba(79, 172, 254, 0.3)'
            }}>
              <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
                {abnormalResults.length}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9, fontWeight: '600' }}>
                Anormal Sonuç
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div style={{
              background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
              color: 'white',
              padding: '24px',
              borderRadius: '16px',
              textAlign: 'center',
              boxShadow: '0 8px 25px rgba(67, 233, 123, 0.3)'
            }}>
              <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
                {labResults.filter(r => r.status === 'pending').length}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9, fontWeight: '600' }}>
                Bekleyen
              </div>
            </div>
          </div>
        </div>

        {/* Modern Test Tipi Filtreleri */}
        <div className="mb-4">
          <h6 style={{ fontWeight: '600', marginBottom: '16px', color: '#333' }}>
            Test Kategorileri
          </h6>
          <div className="d-flex flex-wrap gap-2">
            {testTypes.map(type => (
              <button
                key={type.value}
                className={`btn ${filterType === type.value ? 'btn-primary' : 'btn-outline-primary'} btn-sm`}
                onClick={() => setFilterType(type.value)}
                style={{
                  borderRadius: '25px',
                  padding: '8px 16px',
                  fontWeight: '600',
                  border: 'none',
                  boxShadow: filterType === type.value ? '0 4px 15px rgba(0,123,255,0.3)' : 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                {type.label} 
                <span className="badge bg-light text-primary ms-2" style={{ borderRadius: '12px' }}>
                  {type.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Modern Lab Sonuçları Listesi */}
        <div className="table-responsive" style={{ 
          borderRadius: '12px', 
          overflow: 'hidden',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <table className="table table-hover mb-0">
            <thead style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}>
              <tr>
                <th style={{ border: 'none', padding: '16px', fontWeight: '600' }}>
                  <Calendar size={16} className="me-2" />
                  Tarih
                </th>
                <th style={{ border: 'none', padding: '16px', fontWeight: '600' }}>
                  <Activity size={16} className="me-2" />
                  Test Adı
                </th>
                <th style={{ border: 'none', padding: '16px', fontWeight: '600' }}>
                  <Target size={16} className="me-2" />
                  Doktor
                </th>
                <th style={{ border: 'none', padding: '16px', fontWeight: '600' }}>
                  <Shield size={16} className="me-2" />
                  Sonuç Durumu
                </th>
                <th style={{ border: 'none', padding: '16px', fontWeight: '600' }}>
                  <FileText size={16} className="me-2" />
                  Notlar
                </th>
                <th style={{ border: 'none', padding: '16px', fontWeight: '600' }}>
                  <Zap size={16} className="me-2" />
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredResults.map(result => {
                const abnormalCount = result.results.filter(r => r.status !== 'normal').length;
                const hasAbnormal = abnormalCount > 0;
                
                return (
                  <tr key={result.id} style={{ 
                    borderBottom: '1px solid #f0f0f0',
                    transition: 'all 0.3s ease'
                  }}>
                    <td style={{ padding: '16px', verticalAlign: 'middle' }}>
                      <div className="d-flex align-items-center">
                        <div style={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          borderRadius: '8px',
                          padding: '6px',
                          marginRight: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Calendar size={14} />
                        </div>
                        <div>
                          <div style={{ fontWeight: '600', color: '#333' }}>
                            {new Date(result.date).toLocaleDateString('tr-TR')}
                          </div>
                          <div style={{ fontSize: '12px', color: '#666' }}>
                            {new Date(result.date).toLocaleTimeString('tr-TR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '16px', verticalAlign: 'middle' }}>
                      <div className="d-flex align-items-center">
                        <div style={{
                          background: hasAbnormal ? '#ff6b6b' : '#51cf66',
                          color: 'white',
                          borderRadius: '8px',
                          padding: '6px',
                          marginRight: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Activity size={14} />
                        </div>
                        <div>
                          <div style={{ fontWeight: '600', color: '#333' }}>
                            {result.testName}
                          </div>
                          <div style={{ fontSize: '12px', color: '#666' }}>
                            {result.results.length} parametre
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '16px', verticalAlign: 'middle' }}>
                      <div style={{ fontWeight: '500', color: '#333' }}>
                        {result.doctor}
                      </div>
                    </td>
                    <td style={{ padding: '16px', verticalAlign: 'middle' }}>
                      {hasAbnormal ? (
                        <span className="badge" style={{
                          background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
                          color: 'white',
                          padding: '8px 12px',
                          borderRadius: '20px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          width: 'fit-content'
                        }}>
                          <AlertTriangle size={12} />
                          {abnormalCount} Anormal
                        </span>
                      ) : (
                        <span className="badge" style={{
                          background: 'linear-gradient(135deg, #51cf66 0%, #40c057 100%)',
                          color: 'white',
                          padding: '8px 12px',
                          borderRadius: '20px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          width: 'fit-content'
                        }}>
                          <CheckCircle size={12} />
                          Normal
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '16px', verticalAlign: 'middle' }}>
                      <div style={{ 
                        color: '#666', 
                        fontSize: '14px',
                        maxWidth: '200px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {result.notes}
                      </div>
                    </td>
                    <td style={{ padding: '16px', verticalAlign: 'middle' }}>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleViewDetails(result)}
                          title="Detayları Görüntüle"
                          style={{
                            borderRadius: '8px',
                            padding: '8px 12px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                        >
                          <Eye size={14} />
                          Detay
                        </button>
                        <button
                          className="btn btn-outline-success btn-sm"
                          title="Rapor İndir"
                          style={{
                            borderRadius: '8px',
                            padding: '8px 12px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                        >
                          <Download size={14} />
                          İndir
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredResults.length === 0 && (
          <div className="text-center py-4">
            <Activity size={48} className="mb-3 text-muted" />
            <p className="text-muted">Seçilen kategoride lab sonucu bulunmuyor</p>
          </div>
        )}
      </div>

      {/* Lab Sonucu Detay Modal - Modern Tasarım */}
      {showModal && selectedTest && (
        <div 
          className="modal show d-block" 
          style={{ 
            backgroundColor: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(8px)',
            animation: 'fadeIn 0.3s ease-out'
          }}
        >
          <div 
            className="modal-dialog modal-xl"
            style={{
              animation: 'slideInUp 0.4s ease-out',
              transform: 'translateY(0)'
            }}
          >
            <div 
              className="modal-content"
              style={{
                borderRadius: '20px',
                border: 'none',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)',
                overflow: 'hidden',
                background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)'
              }}
            >
              {/* Modern Header */}
              <div 
                className="modal-header"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  padding: '24px 32px',
                  color: 'white',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  right: '-20%',
                  width: '200px',
                  height: '200px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '50%',
                  animation: 'float 6s ease-in-out infinite'
                }}></div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <h4 className="modal-title mb-2" style={{ 
                    fontWeight: '700',
                    fontSize: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <div style={{
                      background: 'rgba(255,255,255,0.2)',
                      padding: '12px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Activity size={24} />
                    </div>
                    {selectedTest.testName}
                  </h4>
                  <p className="mb-0" style={{ 
                    opacity: '0.9',
                    fontSize: '16px',
                    fontWeight: '500'
                  }}>
                    Detaylı Laboratuvar Sonuçları
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setSelectedTest(null);
                  }}
                  style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    background: 'rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    padding: '8px',
                    border: 'none',
                    fontSize: '18px',
                    zIndex: 3,
                    color: 'white',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.3)';
                    e.target.style.transform = 'scale(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.2)';
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Modern Body */}
              <div className="modal-body" style={{ padding: '32px' }}>
                {/* Test Bilgileri Kartları */}
                <div className="row mb-4">
                  <div className="col-md-6 mb-3">
                    <div style={{
                      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      color: 'white',
                      padding: '20px',
                      borderRadius: '16px',
                      boxShadow: '0 8px 25px rgba(240, 147, 251, 0.3)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <Calendar size={20} />
                        <span style={{ fontWeight: '600', fontSize: '14px' }}>Test Tarihi</span>
                      </div>
                      <div style={{ fontSize: '18px', fontWeight: '700' }}>
                        {new Date(selectedTest.date).toLocaleDateString('tr-TR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div style={{
                      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                      color: 'white',
                      padding: '20px',
                      borderRadius: '16px',
                      boxShadow: '0 8px 25px rgba(79, 172, 254, 0.3)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <User size={20} />
                        <span style={{ fontWeight: '600', fontSize: '14px' }}>Sorumlu Doktor</span>
                      </div>
                      <div style={{ fontSize: '18px', fontWeight: '700' }}>
                        {selectedTest.doctor}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Notlar */}
                {selectedTest.notes && (
                  <div style={{
                    background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                    border: 'none',
                    borderRadius: '16px',
                    padding: '20px',
                    marginBottom: '32px',
                    boxShadow: '0 8px 25px rgba(168, 237, 234, 0.2)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                      <FileText size={20} style={{ color: '#667eea' }} />
                      <span style={{ fontWeight: '700', color: '#374151', fontSize: '16px' }}>Doktor Notları</span>
                    </div>
                    <p style={{ margin: 0, color: '#4b5563', fontSize: '15px', lineHeight: '1.6' }}>
                      {selectedTest.notes}
                    </p>
                  </div>
                )}

                {/* Modern Sonuçlar Tablosu */}
                <div style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '24px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                  border: '1px solid rgba(0, 0, 0, 0.05)'
                }}>
                  <h5 style={{ 
                    marginBottom: '24px', 
                    color: '#374151',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}>
                    <div style={{
                      background: 'linear-gradient(135deg, #667eea, #764ba2)',
                      color: 'white',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}>
                      Sonuçlar
                    </div>
                    Laboratuvar Parametreleri
                  </h5>
                  
                  <div className="table-responsive">
                    <table style={{
                      width: '100%',
                      borderCollapse: 'separate',
                      borderSpacing: '0'
                    }}>
                      <thead>
                        <tr style={{ background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)' }}>
                          <th style={{
                            padding: '16px 20px',
                            textAlign: 'left',
                            fontWeight: '700',
                            color: '#374151',
                            fontSize: '14px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            borderBottom: '2px solid #e2e8f0'
                          }}>Parametre</th>
                          <th style={{
                            padding: '16px 20px',
                            textAlign: 'center',
                            fontWeight: '700',
                            color: '#374151',
                            fontSize: '14px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            borderBottom: '2px solid #e2e8f0'
                          }}>Sonuç</th>
                          <th style={{
                            padding: '16px 20px',
                            textAlign: 'center',
                            fontWeight: '700',
                            color: '#374151',
                            fontSize: '14px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            borderBottom: '2px solid #e2e8f0'
                          }}>Birim</th>
                          <th style={{
                            padding: '16px 20px',
                            textAlign: 'center',
                            fontWeight: '700',
                            color: '#374151',
                            fontSize: '14px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            borderBottom: '2px solid #e2e8f0'
                          }}>Normal Aralık</th>
                          <th style={{
                            padding: '16px 20px',
                            textAlign: 'center',
                            fontWeight: '700',
                            color: '#374151',
                            fontSize: '14px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            borderBottom: '2px solid #e2e8f0'
                          }}>Durum</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedTest.results.map((result, index) => (
                          <tr 
                            key={index}
                            style={{
                              borderBottom: '1px solid #f1f5f9',
                              transition: 'all 0.2s ease',
                              cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = '#f8fafc';
                              e.currentTarget.style.transform = 'translateX(4px)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'transparent';
                              e.currentTarget.style.transform = 'translateX(0)';
                            }}
                          >
                            <td style={{ padding: '20px', fontWeight: '600', color: '#374151' }}>
                              {result.parameter}
                            </td>
                            <td style={{ padding: '20px', textAlign: 'center' }}>
                              <span style={{
                                fontSize: '18px',
                                fontWeight: '700',
                                color: result.status === 'normal' ? '#10b981' : 
                                       result.status === 'high' ? '#ef4444' : '#f59e0b',
                                background: result.status === 'normal' ? 'rgba(16, 185, 129, 0.1)' : 
                                           result.status === 'high' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                padding: '8px 16px',
                                borderRadius: '12px',
                                display: 'inline-block'
                              }}>
                                {result.value}
                              </span>
                            </td>
                            <td style={{ padding: '20px', textAlign: 'center', color: '#6b7280', fontWeight: '500' }}>
                              {result.unit}
                            </td>
                            <td style={{ padding: '20px', textAlign: 'center', color: '#6b7280', fontWeight: '500' }}>
                              {result.normalRange}
                            </td>
                            <td style={{ padding: '20px', textAlign: 'center' }}>
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                {getStatusIcon(result.status)}
                                <span style={{
                                  background: result.status === 'normal' ? '#10b981' : 
                                             result.status === 'high' ? '#ef4444' : '#f59e0b',
                                  color: 'white',
                                  padding: '6px 12px',
                                  borderRadius: '20px',
                                  fontSize: '12px',
                                  fontWeight: '600',
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.5px'
                                }}>
                                  {getStatusLabel(result.status)}
                                </span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Anormal Sonuçlar Uyarısı */}
                {selectedTest.results.some(r => r.status !== 'normal') && (
                  <div style={{
                    background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
                    border: '2px solid #f59e0b',
                    borderRadius: '16px',
                    padding: '20px',
                    marginTop: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    boxShadow: '0 8px 25px rgba(245, 158, 11, 0.2)'
                  }}>
                    <div style={{
                      background: '#f59e0b',
                      color: 'white',
                      padding: '12px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <AlertTriangle size={24} />
                    </div>
                    <div>
                      <h6 style={{ margin: 0, color: '#92400e', fontWeight: '700', fontSize: '16px' }}>
                        ⚠️ Dikkat: Anormal Sonuçlar Tespit Edildi
                      </h6>
                      <p style={{ margin: '8px 0 0 0', color: '#92400e', fontSize: '14px', lineHeight: '1.5' }}>
                        Bu testte anormal sonuçlar bulunmaktadır. Lütfen doktorunuzla görüşünüz ve 
                        gerekli önlemleri alınız.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Modern Footer - Sadece Rapor İndir Butonu */}
              <div 
                className="modal-footer"
                style={{
                  background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
                  border: 'none',
                  padding: '24px 32px',
                  display: 'flex',
                  gap: '16px',
                  justifyContent: 'flex-end'
                }}
              >
                <button
                  type="button"
                  style={{
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '12px',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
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
                  <Download size={16} />
                  Rapor İndir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Lab Analiz Modal */}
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
            borderRadius: '16px',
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
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Brain size={24} color="white" />
                <div>
                  <h2 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>
                    AI Lab Analiz Sonuçları
                  </h2>
                  <p style={{ fontSize: '14px', opacity: 0.9, margin: '4px 0 0 0' }}>
                    Analiz Tarihi: {aiAnalysis.summary.analysisDate}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAiAnalysis(false)}
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: 'white',
                  padding: '8px',
                  borderRadius: '8px'
                }}
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div style={{ padding: '24px', maxHeight: '70vh', overflowY: 'auto' }}>
              {/* Özet Kartları */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                <div style={{ padding: '20px', backgroundColor: '#fef2f2', borderRadius: '12px', border: '1px solid #fecaca' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <AlertTriangle size={20} color="#dc2626" />
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#dc2626' }}>Anormal Sonuçlar</span>
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: '700', color: '#dc2626' }}>
                    {aiAnalysis.summary.abnormalCount}
                  </div>
                </div>
                
                <div style={{ padding: '20px', backgroundColor: '#f0f9ff', borderRadius: '12px', border: '1px solid #bae6fd' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <CheckCircle size={20} color="#2563eb" />
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#2563eb' }}>Toplam Test</span>
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: '700', color: '#2563eb' }}>
                    {aiAnalysis.summary.totalTests}
                  </div>
                </div>
                
                <div style={{ padding: '20px', backgroundColor: '#f0fdf4', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <TrendingUp size={20} color="#16a34a" />
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#16a34a' }}>Kritik Bulgular</span>
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: '700', color: '#16a34a' }}>
                    {aiAnalysis.summary.criticalCount}
                  </div>
                </div>
                
                <div style={{ padding: '20px', backgroundColor: '#fffbeb', borderRadius: '12px', border: '1px solid #fed7aa' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <Target size={20} color="#d97706" />
                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#d97706' }}>Öneriler</span>
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: '700', color: '#d97706' }}>
                    {aiAnalysis.summary.recommendationsCount}
                  </div>
                </div>
              </div>

              {/* Genel Değerlendirme */}
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                  Genel Değerlendirme
                </h3>
                <div style={{ 
                  padding: '24px', 
                  backgroundColor: aiAnalysis.overallAssessment.riskLevel === 'Yüksek' ? '#fef2f2' : '#f0f9ff',
                  borderRadius: '12px',
                  border: `1px solid ${aiAnalysis.overallAssessment.riskLevel === 'Yüksek' ? '#fecaca' : '#bae6fd'}`
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <span style={{ 
                      padding: '6px 16px', 
                      borderRadius: '25px', 
                      fontSize: '14px', 
                      fontWeight: '600',
                      backgroundColor: aiAnalysis.overallAssessment.riskLevel === 'Yüksek' ? '#dc2626' : '#2563eb',
                      color: 'white'
                    }}>
                      {aiAnalysis.overallAssessment.riskLevel} Risk
                    </span>
                    <span style={{ 
                      padding: '6px 16px', 
                      borderRadius: '25px', 
                      fontSize: '14px', 
                      fontWeight: '600',
                      backgroundColor: aiAnalysis.overallAssessment.priority === 'Acil' ? '#dc2626' : '#16a34a',
                      color: 'white'
                    }}>
                      {aiAnalysis.overallAssessment.priority} Öncelik
                    </span>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>
                      Sonraki Adımlar:
                    </h4>
                    <ul style={{ margin: 0, paddingLeft: '20px' }}>
                      {aiAnalysis.overallAssessment.nextSteps.map((step, index) => (
                        <li key={index} style={{ fontSize: '14px', color: '#374151', marginBottom: '6px' }}>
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
                        padding: '20px',
                        backgroundColor: finding.type === 'warning' ? '#fef2f2' : '#f0f9ff',
                        borderRadius: '12px',
                        border: `1px solid ${finding.type === 'warning' ? '#fecaca' : '#bae6fd'}`
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                          {finding.type === 'warning' ? <AlertTriangle size={18} color="#dc2626" /> : <Activity size={18} color="#2563eb" />}
                          <span style={{ 
                            fontSize: '16px', 
                            fontWeight: '600', 
                            color: finding.type === 'warning' ? '#dc2626' : '#2563eb'
                          }}>
                            {finding.title}
                          </span>
                          <span style={{
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: '500',
                            backgroundColor: finding.priority === 'high' ? '#fef2f2' : '#f0f9ff',
                            color: finding.priority === 'high' ? '#dc2626' : '#2563eb'
                          }}>
                            {finding.priority === 'high' ? 'Yüksek' : 'Orta'} Öncelik
                          </span>
                        </div>
                        <p style={{ fontSize: '14px', color: '#374151', margin: '0 0 8px 0' }}>
                          {finding.description}
                        </p>
                        <div style={{ 
                          padding: '12px', 
                          backgroundColor: finding.type === 'warning' ? '#fef2f2' : '#f0f9ff',
                          borderRadius: '8px',
                          fontSize: '13px',
                          color: finding.type === 'warning' ? '#dc2626' : '#2563eb',
                          fontWeight: '500'
                        }}>
                          <strong>Parametre:</strong> {finding.parameter} | 
                          <strong> Değer:</strong> {finding.value} | 
                          <strong> Normal Aralık:</strong> {finding.normalRange}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Öneriler */}
              {aiAnalysis.recommendations.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                    AI Önerileri
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {aiAnalysis.recommendations.map((rec, index) => (
                      <div key={index} style={{
                        padding: '20px',
                        backgroundColor: '#f8fafc',
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                          <CheckCircle size={18} color="#16a34a" />
                          <span style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                            {rec.title}
                          </span>
                          <span style={{
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: '500',
                            backgroundColor: rec.priority === 'high' ? '#fef2f2' : '#f0f9ff',
                            color: rec.priority === 'high' ? '#dc2626' : '#2563eb'
                          }}>
                            {rec.priority === 'high' ? 'Yüksek' : 'Orta'} Öncelik
                          </span>
                        </div>
                        <p style={{ fontSize: '14px', color: '#374151', margin: '0 0 12px 0' }}>
                          {rec.description}
                        </p>
                        <div style={{ 
                          padding: '12px', 
                          backgroundColor: '#f0f9ff', 
                          borderRadius: '8px',
                          fontSize: '13px',
                          color: '#2563eb',
                          fontWeight: '500'
                        }}>
                          💡 <strong>Eylem Planı:</strong> {rec.action}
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
                        padding: '20px',
                        backgroundColor: trend.impact === 'positive' ? '#f0fdf4' : '#fef2f2',
                        borderRadius: '12px',
                        border: `1px solid ${trend.impact === 'positive' ? '#bbf7d0' : '#fecaca'}`
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                          <TrendingUp size={18} color={trend.impact === 'positive' ? '#16a34a' : '#dc2626'} />
                          <span style={{ 
                            fontSize: '16px', 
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
                        padding: '20px',
                        backgroundColor: '#fffbeb',
                        borderRadius: '12px',
                        border: '1px solid #fed7aa'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                          <AlertTriangle size={18} color="#d97706" />
                          <span style={{ fontSize: '16px', fontWeight: '600', color: '#d97706' }}>
                            {alert.title}
                          </span>
                        </div>
                        <p style={{ fontSize: '14px', color: '#374151', margin: '0 0 12px 0' }}>
                          {alert.description}
                        </p>
                        <div style={{ 
                          padding: '12px', 
                          backgroundColor: '#fef3c7', 
                          borderRadius: '8px',
                          fontSize: '13px',
                          color: '#92400e',
                          fontWeight: '500'
                        }}>
                          ⚠️ <strong>Önerilen Eylem:</strong> {alert.action}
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
    </div>
  );
};

export default LabResultsIntegration;
