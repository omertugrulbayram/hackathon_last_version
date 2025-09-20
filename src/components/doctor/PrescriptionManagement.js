import React, { useState, useEffect } from 'react';
import { Pill, Plus, Edit, Trash2, FileText, Printer, Download, AlertTriangle, CheckCircle, Calendar, User, Clock, TrendingUp, Activity, Shield, Zap, Brain, Target, Heart, AlertCircle } from 'lucide-react';

const PrescriptionManagement = ({ patient, onPrescriptionUpdate }) => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingPrescription, setEditingPrescription] = useState(null);
  const [formData, setFormData] = useState({
    date: '',
    doctor: '',
    medications: [],
    notes: '',
    status: 'active'
  });
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAiAnalysis, setShowAiAnalysis] = useState(false);

  // Örnek reçete verileri
  useEffect(() => {
    const samplePrescriptions = [
      {
        id: 1,
        date: '2024-01-10',
        doctor: 'Dr. Ahmet Yılmaz',
        medications: [
          { name: 'Paracetamol', dosage: '500mg', frequency: '3x1', duration: '7 gün' },
          { name: 'Ibuprofen', dosage: '400mg', frequency: '2x1', duration: '5 gün' }
        ],
        notes: 'Ateş ve ağrı için',
        status: 'active',
        patientId: patient?.id
      },
      {
        id: 2,
        date: '2024-01-05',
        doctor: 'Dr. Mehmet Kaya',
        medications: [
          { name: 'Amoxicillin', dosage: '875mg', frequency: '2x1', duration: '10 gün' }
        ],
        notes: 'Enfeksiyon tedavisi',
        status: 'completed',
        patientId: patient?.id
      }
    ];
    setPrescriptions(samplePrescriptions);
  }, [patient]);

  const statusOptions = [
    { value: 'active', label: 'Aktif', color: 'success' },
    { value: 'completed', label: 'Tamamlandı', color: 'primary' },
    { value: 'cancelled', label: 'İptal', color: 'danger' },
    { value: 'expired', label: 'Süresi Doldu', color: 'warning' }
  ];

  // AI Reçete Analizi
  const performAIAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simüle edilmiş AI analizi
    setTimeout(() => {
      const analysis = {
        overallRisk: calculateOverallRisk(),
        drugInteractions: analyzeDrugInteractions(),
        recommendations: generateRecommendations(),
        trends: analyzePrescriptionTrends(),
        warnings: generateWarnings(),
        effectiveness: analyzeEffectiveness(),
        compliance: analyzeCompliance()
      };
      
      setAiAnalysis(analysis);
      setIsAnalyzing(false);
      setShowAiAnalysis(true);
    }, 2000);
  };

  const calculateOverallRisk = () => {
    const activePrescriptions = prescriptions.filter(p => p.status === 'active');
    const riskFactors = [];
    
    if (activePrescriptions.length > 5) riskFactors.push('Çok fazla aktif ilaç');
    if (activePrescriptions.some(p => p.medications.some(m => m.name.includes('Warfarin')))) {
      riskFactors.push('Kan sulandırıcı kullanımı');
    }
    if (activePrescriptions.some(p => p.medications.some(m => m.name.includes('Digoxin')))) {
      riskFactors.push('Kalp ilacı kullanımı');
    }
    
    const riskLevel = riskFactors.length > 2 ? 'Yüksek' : riskFactors.length > 0 ? 'Orta' : 'Düşük';
    return { level: riskLevel, factors: riskFactors };
  };

  const analyzeDrugInteractions = () => {
    const interactions = [
      {
        drugs: ['Paracetamol', 'Ibuprofen'],
        severity: 'Orta',
        description: 'Her iki ilaç da karaciğer enzimlerini etkileyebilir',
        recommendation: 'Karaciğer fonksiyonları takip edilmeli'
      },
      {
        drugs: ['Amoxicillin', 'Warfarin'],
        severity: 'Yüksek',
        description: 'Antibiyotik kan sulandırıcının etkisini artırabilir',
        recommendation: 'INR değerleri sık takip edilmeli'
      }
    ];
    return interactions;
  };

  const generateRecommendations = () => {
    return [
      {
        type: 'optimization',
        title: 'İlaç Optimizasyonu',
        description: 'Metformin dozunu günde 2x500mg olarak ayarlayabilirsiniz',
        priority: 'Yüksek'
      },
      {
        type: 'monitoring',
        title: 'Takip Önerisi',
        description: 'Kan şekeri seviyelerini haftalık kontrol edin',
        priority: 'Orta'
      },
      {
        type: 'lifestyle',
        title: 'Yaşam Tarzı',
        description: 'Düzenli egzersiz ve diyet ile ilaç ihtiyacı azalabilir',
        priority: 'Düşük'
      }
    ];
  };

  const analyzePrescriptionTrends = () => {
    return {
      totalPrescriptions: prescriptions.length,
      activePrescriptions: prescriptions.filter(p => p.status === 'active').length,
      averageMedicationsPerPrescription: prescriptions.reduce((acc, p) => acc + p.medications.length, 0) / prescriptions.length,
      mostPrescribedMedication: 'Paracetamol',
      trend: 'Stabil'
    };
  };

  const generateWarnings = () => {
    return [
      {
        type: 'interaction',
        message: 'Paracetamol ve Ibuprofen birlikte kullanımında dikkatli olun',
        severity: 'warning'
      },
      {
        type: 'dosage',
        message: 'Metformin dozu böbrek fonksiyonlarına göre ayarlanmalı',
        severity: 'info'
      }
    ];
  };

  const analyzeEffectiveness = () => {
    return {
      overallEffectiveness: 'İyi',
      improvementAreas: ['Kan şekeri kontrolü', 'Ağrı yönetimi'],
      successRate: 85
    };
  };

  const analyzeCompliance = () => {
    return {
      overallCompliance: 'Orta',
      factors: ['İlaç sayısı fazla', 'Karmaşık dozaj programı'],
      suggestions: ['Basitleştirilmiş dozaj', 'Hasta eğitimi']
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingPrescription) {
      // Güncelleme
      const updatedPrescriptions = prescriptions.map(pres => 
        pres.id === editingPrescription.id 
          ? { ...pres, ...formData }
          : pres
      );
      setPrescriptions(updatedPrescriptions);
    } else {
      // Yeni ekleme
      const newPrescription = {
        id: Date.now(),
        ...formData,
        patientId: patient?.id
      };
      setPrescriptions([...prescriptions, newPrescription]);
    }

    setShowModal(false);
    setEditingPrescription(null);
    setFormData({
      date: '',
      doctor: '',
      medications: [],
      notes: '',
      status: 'active'
    });
  };

  const handleEdit = (prescription) => {
    setEditingPrescription(prescription);
    setFormData(prescription);
    setShowModal(true);
  };

  const handleDelete = (prescriptionId) => {
    if (window.confirm('Bu reçeteyi silmek istediğinizden emin misiniz?')) {
      setPrescriptions(prescriptions.filter(pres => pres.id !== prescriptionId));
    }
  };

  const addMedication = () => {
    setFormData({
      ...formData,
      medications: [...formData.medications, { name: '', dosage: '', frequency: '', duration: '' }]
    });
  };

  const updateMedication = (index, field, value) => {
    const updatedMedications = [...formData.medications];
    updatedMedications[index][field] = value;
    setFormData({ ...formData, medications: updatedMedications });
  };

  const removeMedication = (index) => {
    const updatedMedications = formData.medications.filter((_, i) => i !== index);
    setFormData({ ...formData, medications: updatedMedications });
  };

  const getStatusColor = (status) => {
    const statusMap = {
      active: 'gov-badge-success',
      completed: 'gov-badge-primary',
      cancelled: 'gov-badge-danger',
      expired: 'gov-badge-warning'
    };
    return statusMap[status] || 'gov-badge-secondary';
  };

  const getStatusLabel = (status) => {
    const statusObj = statusOptions.find(s => s.value === status);
    return statusObj ? statusObj.label : status;
  };

  const activePrescriptions = prescriptions.filter(pres => pres.status === 'active');
  const totalMedications = prescriptions.reduce((total, pres) => total + pres.medications.length, 0);

  return (
    <div className="gov-card" style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      overflow: 'hidden'
    }}>
      {/* Modern Header */}
      <div style={{ 
        background: 'rgba(255,255,255,0.1)', 
        padding: '24px',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.2)'
      }}>
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h4 className="mb-1" style={{ fontWeight: '700', fontSize: '28px' }}>
              <Pill size={28} style={{ marginRight: '12px', color: '#ffd700' }} />
              Reçete Yönetimi
            </h4>
            <p className="mb-0" style={{ opacity: '0.9', fontSize: '16px' }}>
              {patient?.name} {patient?.surname} - Reçete Geçmişi
            </p>
          </div>
          <div className="d-flex gap-3">
            <button
              style={{
                background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
                border: 'none',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '12px',
                fontWeight: '600',
                fontSize: '14px',
                boxShadow: '0 8px 20px rgba(79, 172, 254, 0.3)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 12px 25px rgba(79, 172, 254, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 20px rgba(79, 172, 254, 0.3)';
              }}
              onClick={performAIAnalysis}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <Brain size={18} className="spinning" />
                  Analiz Ediliyor...
                </>
              ) : (
                <>
                  <Brain size={18} />
                  AI Reçete Analizi
                </>
              )}
            </button>
            <button
              style={{
                background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                border: 'none',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '12px',
                fontWeight: '600',
                fontSize: '14px',
                boxShadow: '0 8px 20px rgba(255,107,107,0.3)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 12px 25px rgba(255,107,107,0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 20px rgba(255,107,107,0.3)';
              }}
              onClick={() => setShowModal(true)}
            >
              <Plus size={18} />
              Yeni Reçete
            </button>
          </div>
        </div>
      </div>
      
      <div style={{ padding: '24px' }}>
        {/* Modern İstatistikler */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div style={{ 
              background: 'rgba(255,255,255,0.15)', 
              padding: '20px', 
              borderRadius: '16px',
              textAlign: 'center',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <div style={{ 
                background: 'rgba(255,255,255,0.2)', 
                width: '50px', 
                height: '50px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 12px',
                color: '#ffd700'
              }}>
                <FileText size={24} />
              </div>
              <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '4px' }}>
                {prescriptions.length}
              </div>
              <div style={{ fontSize: '14px', opacity: '0.9' }}>Toplam Reçete</div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div style={{ 
              background: 'rgba(255,255,255,0.15)', 
              padding: '20px', 
              borderRadius: '16px',
              textAlign: 'center',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <div style={{ 
                background: 'rgba(255,255,255,0.2)', 
                width: '50px', 
                height: '50px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 12px',
                color: '#4ade80'
              }}>
                <Activity size={24} />
              </div>
              <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '4px' }}>
                {activePrescriptions.length}
              </div>
              <div style={{ fontSize: '14px', opacity: '0.9' }}>Aktif Reçete</div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div style={{ 
              background: 'rgba(255,255,255,0.15)', 
              padding: '20px', 
              borderRadius: '16px',
              textAlign: 'center',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <div style={{ 
                background: 'rgba(255,255,255,0.2)', 
                width: '50px', 
                height: '50px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 12px',
                color: '#60a5fa'
              }}>
                <Pill size={24} />
              </div>
              <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '4px' }}>
                {totalMedications}
              </div>
              <div style={{ fontSize: '14px', opacity: '0.9' }}>Toplam İlaç</div>
            </div>
          </div>
          
          <div className="col-md-3">
            <div style={{ 
              background: 'rgba(255,255,255,0.15)', 
              padding: '20px', 
              borderRadius: '16px',
              textAlign: 'center',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <div style={{ 
                background: 'rgba(255,255,255,0.2)', 
                width: '50px', 
                height: '50px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 12px',
                color: '#fbbf24'
              }}>
                <Clock size={24} />
              </div>
              <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '4px' }}>
                {prescriptions.filter(pres => pres.status === 'expired').length}
              </div>
              <div style={{ fontSize: '14px', opacity: '0.9' }}>Süresi Dolan</div>
            </div>
          </div>
        </div>

        {/* Modern Reçete Listesi */}
        <div style={{ 
          background: 'rgba(255,255,255,0.1)', 
          borderRadius: '16px', 
          padding: '20px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          <h6 style={{ color: 'white', marginBottom: '20px', fontWeight: '600', fontSize: '18px' }}>
            <FileText size={20} style={{ marginRight: '8px' }} />
            Reçete Geçmişi
          </h6>
          
          <div className="table-responsive">
            <table style={{ 
              width: '100%', 
              borderCollapse: 'separate', 
              borderSpacing: '0',
              color: 'white'
            }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.1)' }}>
                  <th style={{ 
                    padding: '16px', 
                    textAlign: 'left', 
                    fontWeight: '600',
                    borderBottom: '2px solid rgba(255,255,255,0.2)',
                    fontSize: '14px'
                  }}>
                    <Calendar size={16} style={{ marginRight: '8px' }} />
                    Tarih
                  </th>
                  <th style={{ 
                    padding: '16px', 
                    textAlign: 'left', 
                    fontWeight: '600',
                    borderBottom: '2px solid rgba(255,255,255,0.2)',
                    fontSize: '14px'
                  }}>
                    <User size={16} style={{ marginRight: '8px' }} />
                    Doktor
                  </th>
                  <th style={{ 
                    padding: '16px', 
                    textAlign: 'left', 
                    fontWeight: '600',
                    borderBottom: '2px solid rgba(255,255,255,0.2)',
                    fontSize: '14px'
                  }}>
                    <Pill size={16} style={{ marginRight: '8px' }} />
                    İlaçlar
                  </th>
                  <th style={{ 
                    padding: '16px', 
                    textAlign: 'left', 
                    fontWeight: '600',
                    borderBottom: '2px solid rgba(255,255,255,0.2)',
                    fontSize: '14px'
                  }}>
                    <Activity size={16} style={{ marginRight: '8px' }} />
                    Durum
                  </th>
                  <th style={{ 
                    padding: '16px', 
                    textAlign: 'left', 
                    fontWeight: '600',
                    borderBottom: '2px solid rgba(255,255,255,0.2)',
                    fontSize: '14px'
                  }}>
                    <FileText size={16} style={{ marginRight: '8px' }} />
                    Notlar
                  </th>
                  <th style={{ 
                    padding: '16px', 
                    textAlign: 'center', 
                    fontWeight: '600',
                    borderBottom: '2px solid rgba(255,255,255,0.2)',
                    fontSize: '14px'
                  }}>
                    İşlemler
                  </th>
                </tr>
              </thead>
              <tbody>
                {prescriptions.map((prescription, index) => (
                  <tr key={prescription.id} style={{ 
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                  }}>
                    <td style={{ padding: '16px', fontSize: '14px' }}>
                      <div style={{ 
                        background: 'rgba(255,255,255,0.1)', 
                        padding: '8px 12px', 
                        borderRadius: '8px',
                        display: 'inline-block',
                        fontWeight: '500'
                      }}>
                        {new Date(prescription.date).toLocaleDateString('tr-TR')}
                      </div>
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: '500' }}>
                      {prescription.doctor}
                    </td>
                    <td style={{ padding: '16px' }}>
                      <div className="d-flex flex-wrap gap-2">
                        {prescription.medications.map((med, medIndex) => (
                          <span key={medIndex} style={{
                            background: 'linear-gradient(135deg, #4ade80, #22c55e)',
                            color: 'white',
                            padding: '6px 12px',
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(74,222,128,0.3)'
                          }}>
                            {med.name}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        background: prescription.status === 'active' ? 'linear-gradient(135deg, #4ade80, #22c55e)' :
                                   prescription.status === 'completed' ? 'linear-gradient(135deg, #60a5fa, #3b82f6)' :
                                   prescription.status === 'cancelled' ? 'linear-gradient(135deg, #f87171, #ef4444)' :
                                   'linear-gradient(135deg, #fbbf24, #f59e0b)',
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                      }}>
                        {getStatusLabel(prescription.status)}
                      </span>
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px', opacity: '0.9' }}>
                      {prescription.notes || '-'}
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      <div className="d-flex gap-2 justify-content-center">
                        <button
                          style={{
                            background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
                            border: 'none',
                            color: 'white',
                            padding: '8px 12px',
                            borderRadius: '8px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 2px 8px rgba(96,165,250,0.3)'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 4px 12px rgba(96,165,250,0.4)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 2px 8px rgba(96,165,250,0.3)';
                          }}
                          onClick={() => handleEdit(prescription)}
                          title="Düzenle"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          style={{
                            background: 'linear-gradient(135deg, #4ade80, #22c55e)',
                            border: 'none',
                            color: 'white',
                            padding: '8px 12px',
                            borderRadius: '8px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 2px 8px rgba(74,222,128,0.3)'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 4px 12px rgba(74,222,128,0.4)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 2px 8px rgba(74,222,128,0.3)';
                          }}
                          title="Yazdır"
                        >
                          <Printer size={14} />
                        </button>
                        <button
                          style={{
                            background: 'linear-gradient(135deg, #f87171, #ef4444)',
                            border: 'none',
                            color: 'white',
                            padding: '8px 12px',
                            borderRadius: '8px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            boxShadow: '0 2px 8px rgba(248,113,113,0.3)'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 4px 12px rgba(248,113,113,0.4)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 2px 8px rgba(248,113,113,0.3)';
                          }}
                          onClick={() => handleDelete(prescription.id)}
                          title="Sil"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {prescriptions.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            padding: '60px 20px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '16px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <div style={{ 
              background: 'rgba(255,255,255,0.2)', 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 20px',
              color: '#ffd700'
            }}>
              <Pill size={40} />
            </div>
            <h5 style={{ color: 'white', marginBottom: '12px', fontWeight: '600' }}>
              Henüz reçete bulunmuyor
            </h5>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '24px', fontSize: '16px' }}>
              Bu hasta için ilk reçeteyi oluşturmak için aşağıdaki butona tıklayın
            </p>
            <button
              style={{
                background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                border: 'none',
                color: 'white',
                padding: '16px 32px',
                borderRadius: '12px',
                fontWeight: '600',
                fontSize: '16px',
                boxShadow: '0 8px 20px rgba(255,107,107,0.3)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                margin: '0 auto'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 12px 25px rgba(255,107,107,0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 20px rgba(255,107,107,0.3)';
              }}
              onClick={() => setShowModal(true)}
            >
              <Plus size={20} />
              İlk Reçeteyi Ekle
            </button>
          </div>
        )}
      </div>

      {/* Reçete Ekleme/Düzenleme Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingPrescription ? 'Reçete Düzenle' : 'Yeni Reçete'}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => {
                    setShowModal(false);
                    setEditingPrescription(null);
                    setFormData({
                      date: '',
                      doctor: '',
                      medications: [],
                      notes: '',
                      status: 'active'
                    });
                  }}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="gov-form-group">
                        <label className="gov-label">Tarih</label>
                        <input
                          type="date"
                          className="gov-input"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="gov-form-group">
                        <label className="gov-label">Durum</label>
                        <select
                          className="gov-select"
                          value={formData.status}
                          onChange={(e) => setFormData({...formData, status: e.target.value})}
                        >
                          {statusOptions.map(status => (
                            <option key={status.value} value={status.value}>
                              {status.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="gov-form-group">
                    <label className="gov-label">Doktor</label>
                    <input
                      type="text"
                      className="gov-input"
                      value={formData.doctor}
                      onChange={(e) => setFormData({...formData, doctor: e.target.value})}
                      placeholder="Doktor adı"
                      required
                    />
                  </div>

                  {/* İlaç Listesi */}
                  <div className="gov-form-group">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <label className="gov-label">İlaçlar</label>
                      <button
                        type="button"
                        className="gov-btn gov-btn-sm gov-btn-outline-primary"
                        onClick={addMedication}
                      >
                        <Plus size={14} />
                        İlaç Ekle
                      </button>
                    </div>
                    
                    {formData.medications.map((medication, index) => (
                      <div key={index} className="border rounded p-3 mb-2">
                        <div className="row">
                          <div className="col-md-6">
                            <input
                              type="text"
                              className="gov-input mb-2"
                              placeholder="İlaç adı"
                              value={medication.name}
                              onChange={(e) => updateMedication(index, 'name', e.target.value)}
                              required
                            />
                          </div>
                          <div className="col-md-6">
                            <input
                              type="text"
                              className="gov-input mb-2"
                              placeholder="Dozaj (örn: 500mg)"
                              value={medication.dosage}
                              onChange={(e) => updateMedication(index, 'dosage', e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-md-6">
                            <input
                              type="text"
                              className="gov-input mb-2"
                              placeholder="Sıklık (örn: 3x1)"
                              value={medication.frequency}
                              onChange={(e) => updateMedication(index, 'frequency', e.target.value)}
                              required
                            />
                          </div>
                          <div className="col-md-6">
                            <div className="d-flex">
                              <input
                                type="text"
                                className="gov-input mb-2"
                                placeholder="Süre (örn: 7 gün)"
                                value={medication.duration}
                                onChange={(e) => updateMedication(index, 'duration', e.target.value)}
                                required
                              />
                              <button
                                type="button"
                                className="gov-btn gov-btn-sm gov-btn-outline-danger ms-2"
                                onClick={() => removeMedication(index)}
                                title="İlaç Sil"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="gov-form-group">
                    <label className="gov-label">Notlar</label>
                    <textarea
                      className="gov-input"
                      rows="3"
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      placeholder="Reçete notları..."
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="gov-btn gov-btn-secondary"
                    onClick={() => {
                      setShowModal(false);
                      setEditingPrescription(null);
                    }}
                  >
                    İptal
                  </button>
                  <button type="submit" className="gov-btn gov-btn-primary">
                    {editingPrescription ? 'Güncelle' : 'Kaydet'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* AI Reçete Analiz Modal */}
      {showAiAnalysis && aiAnalysis && (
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
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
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
                      <Brain size={24} />
                    </div>
                    AI Reçete Analizi
                  </h4>
                  <p className="mb-0" style={{ 
                    opacity: '0.9',
                    fontSize: '16px',
                    fontWeight: '500'
                  }}>
                    {patient?.name} {patient?.surname} - Akıllı Reçete Değerlendirmesi
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAiAnalysis(false)}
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
                {/* Risk Değerlendirmesi */}
                <div className="row mb-4">
                  <div className="col-md-4">
                    <div style={{
                      background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                      color: 'white',
                      padding: '20px',
                      borderRadius: '16px',
                      boxShadow: '0 8px 25px rgba(255, 107, 107, 0.3)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <Shield size={20} />
                        <span style={{ fontWeight: '600', fontSize: '14px' }}>Genel Risk Seviyesi</span>
                      </div>
                      <div style={{ fontSize: '24px', fontWeight: '700' }}>
                        {aiAnalysis.overallRisk.level}
                      </div>
                      <div style={{ fontSize: '12px', opacity: '0.9', marginTop: '4px' }}>
                        {aiAnalysis.overallRisk.factors.length} risk faktörü
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div style={{
                      background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
                      color: 'white',
                      padding: '20px',
                      borderRadius: '16px',
                      boxShadow: '0 8px 25px rgba(79, 172, 254, 0.3)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <Target size={20} />
                        <span style={{ fontWeight: '600', fontSize: '14px' }}>Etkinlik Oranı</span>
                      </div>
                      <div style={{ fontSize: '24px', fontWeight: '700' }}>
                        %{aiAnalysis.effectiveness.successRate}
                      </div>
                      <div style={{ fontSize: '12px', opacity: '0.9', marginTop: '4px' }}>
                        {aiAnalysis.effectiveness.overallEffectiveness}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div style={{
                      background: 'linear-gradient(135deg, #a8edea, #fed6e3)',
                      color: '#374151',
                      padding: '20px',
                      borderRadius: '16px',
                      boxShadow: '0 8px 25px rgba(168, 237, 234, 0.3)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <Heart size={20} />
                        <span style={{ fontWeight: '600', fontSize: '14px' }}>Uyum Oranı</span>
                      </div>
                      <div style={{ fontSize: '24px', fontWeight: '700' }}>
                        {aiAnalysis.compliance.overallCompliance}
                      </div>
                      <div style={{ fontSize: '12px', opacity: '0.9', marginTop: '4px' }}>
                        {aiAnalysis.compliance.factors.length} faktör
                      </div>
                    </div>
                  </div>
                </div>

                {/* İlaç Etkileşimleri */}
                <div className="row mb-4">
                  <div className="col-12">
                    <div style={{
                      background: 'white',
                      borderRadius: '20px',
                      padding: '24px',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                      border: '1px solid rgba(0, 0, 0, 0.05)'
                    }}>
                      <h5 style={{ 
                        marginBottom: '20px', 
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
                          Etkileşimler
                        </div>
                        İlaç Etkileşim Analizi
                      </h5>
                      <div className="row">
                        {aiAnalysis.drugInteractions.map((interaction, index) => (
                          <div key={index} className="col-md-6 mb-3">
                            <div style={{
                              background: interaction.severity === 'Yüksek' ? 'linear-gradient(135deg, #ffebee, #ffcdd2)' : 
                                         interaction.severity === 'Orta' ? 'linear-gradient(135deg, #fff3e0, #ffe0b2)' : 
                                         'linear-gradient(135deg, #e8f5e8, #c8e6c9)',
                              padding: '16px',
                              borderRadius: '12px',
                              border: `2px solid ${interaction.severity === 'Yüksek' ? '#f44336' : 
                                                      interaction.severity === 'Orta' ? '#ff9800' : '#4caf50'}`
                            }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                <AlertCircle size={16} style={{ 
                                  color: interaction.severity === 'Yüksek' ? '#f44336' : 
                                         interaction.severity === 'Orta' ? '#ff9800' : '#4caf50'
                                }} />
                                <span style={{ fontWeight: '600', fontSize: '14px' }}>
                                  {interaction.drugs.join(' + ')}
                                </span>
                                <span style={{
                                  background: interaction.severity === 'Yüksek' ? '#f44336' : 
                                             interaction.severity === 'Orta' ? '#ff9800' : '#4caf50',
                                  color: 'white',
                                  padding: '2px 8px',
                                  borderRadius: '12px',
                                  fontSize: '10px',
                                  fontWeight: '600'
                                }}>
                                  {interaction.severity}
                                </span>
                              </div>
                              <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#374151' }}>
                                {interaction.description}
                              </p>
                              <p style={{ margin: 0, fontSize: '12px', fontWeight: '600', color: '#667eea' }}>
                                💡 {interaction.recommendation}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Öneriler */}
                <div className="row mb-4">
                  <div className="col-12">
                    <div style={{
                      background: 'white',
                      borderRadius: '20px',
                      padding: '24px',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                      border: '1px solid rgba(0, 0, 0, 0.05)'
                    }}>
                      <h5 style={{ 
                        marginBottom: '20px', 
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
                          Öneriler
                        </div>
                        AI Önerileri ve İyileştirmeler
                      </h5>
                      <div className="row">
                        {aiAnalysis.recommendations.map((rec, index) => (
                          <div key={index} className="col-md-4 mb-3">
                            <div style={{
                              background: rec.priority === 'Yüksek' ? 'linear-gradient(135deg, #ffebee, #ffcdd2)' : 
                                         rec.priority === 'Orta' ? 'linear-gradient(135deg, #fff3e0, #ffe0b2)' : 
                                         'linear-gradient(135deg, #e8f5e8, #c8e6c9)',
                              padding: '16px',
                              borderRadius: '12px',
                              border: `2px solid ${rec.priority === 'Yüksek' ? '#f44336' : 
                                                      rec.priority === 'Orta' ? '#ff9800' : '#4caf50'}`
                            }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                <Target size={16} style={{ 
                                  color: rec.priority === 'Yüksek' ? '#f44336' : 
                                         rec.priority === 'Orta' ? '#ff9800' : '#4caf50'
                                }} />
                                <span style={{ fontWeight: '600', fontSize: '14px' }}>
                                  {rec.title}
                                </span>
                                <span style={{
                                  background: rec.priority === 'Yüksek' ? '#f44336' : 
                                             rec.priority === 'Orta' ? '#ff9800' : '#4caf50',
                                  color: 'white',
                                  padding: '2px 8px',
                                  borderRadius: '12px',
                                  fontSize: '10px',
                                  fontWeight: '600'
                                }}>
                                  {rec.priority}
                                </span>
                              </div>
                              <p style={{ margin: 0, fontSize: '13px', color: '#374151' }}>
                                {rec.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Uyarılar */}
                {aiAnalysis.warnings.length > 0 && (
                  <div className="row">
                    <div className="col-12">
                      <div style={{
                        background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
                        border: '2px solid #f59e0b',
                        borderRadius: '16px',
                        padding: '20px',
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
                            ⚠️ Önemli Uyarılar
                          </h6>
                          <div style={{ marginTop: '8px' }}>
                            {aiAnalysis.warnings.map((warning, index) => (
                              <p key={index} style={{ margin: '4px 0', color: '#92400e', fontSize: '14px' }}>
                                • {warning.message}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrescriptionManagement;
