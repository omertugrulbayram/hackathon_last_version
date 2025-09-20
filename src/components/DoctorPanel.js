import React, { useState, useEffect } from 'react';
import { Row, Col, Container, Button, Modal } from 'react-bootstrap';
import PatientList from './doctor/PatientList';
import PatientDetails from './doctor/PatientDetails';
import PatientSummaryCard from './doctor/PatientSummaryCardNew';
import ReconciledMedicationList from './doctor/ReconciledMedicationListNew';
import AdvancedTimeline from './doctor/AdvancedTimelineNew';
import AuditLogPanel from './doctor/AuditLogPanel';
import KPIDashboard from './doctor/KPIDashboard';
import ConsentPanel from './ConsentPanelNew';
import AdvancedAIPanel from './doctor/AdvancedAIPanelNew';
import AppointmentScheduling from './doctor/AppointmentScheduling';
import PrescriptionManagement from './doctor/PrescriptionManagement';
import LabResultsIntegration from './doctor/LabResultsIntegration';
import DashboardAnalytics from './doctor/DashboardAnalytics';
import FamilyHistoryPanel from './doctor/FamilyHistoryPanel';
import RiskAnalysisPanel from './doctor/RiskAnalysisPanel';
import GeneticRiskAnalysisPanel from './doctor/GeneticRiskAnalysisPanel';
import GeneticRiskAnalysis from './doctor/GeneticRiskAnalysis';
import ComplaintPanel from './doctor/ComplaintPanel';
import { generateAISummary, analyzeDrugInteractions } from '../utils/aiAnalysis';
import auditLogger from '../utils/auditLog';
import { Target, FileText, Activity, Calendar, Pill, Activity as ActivityIcon, BarChart3, Users, Dna, Family, Shield, MessageSquare } from 'lucide-react';

const DoctorPanel = ({ patients, setPatients, onLogout, user }) => {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPatients, setFilteredPatients] = useState(patients);
  const [selectedDiseases, setSelectedDiseases] = useState([]);
  const [aiSummary, setAiSummary] = useState(null);
  const [drugInteractions, setDrugInteractions] = useState([]);
  const [showAuditLog, setShowAuditLog] = useState(false);
  const [showKPIDashboard, setShowKPIDashboard] = useState(false);
  const [showConsentPanel, setShowConsentPanel] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [complaints, setComplaints] = useState([]);

  // Tüm hastalıkları topla
  const allDiseases = [...new Set(patients.flatMap(patient => patient.chronicDiseases))];

  useEffect(() => {
    setFilteredPatients(patients);
  }, [patients]);

  useEffect(() => {
    // Arama ve filtreleme
    let filtered = patients;

    // Arama filtresi
    if (searchTerm) {
      filtered = filtered.filter(patient =>
        `${patient.name} ${patient.surname}`.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Hastalık filtresi
    if (selectedDiseases.length > 0) {
      filtered = filtered.filter(patient =>
        selectedDiseases.some(disease => patient.chronicDiseases.includes(disease))
      );
    }

    setFilteredPatients(filtered);
  }, [patients, searchTerm, selectedDiseases]);

  useEffect(() => {
    if (selectedPatient) {
      // AI özet oluştur
      const summary = generateAISummary(selectedPatient);
      setAiSummary(summary);

      // İlaç etkileşimlerini analiz et
      const interactions = analyzeDrugInteractions(selectedPatient.medications);
      setDrugInteractions(interactions);

      // Örnek şikayet verilerini oluştur
      const sampleComplaints = generateSampleComplaints(selectedPatient);
      setComplaints(sampleComplaints);
    }
  }, [selectedPatient]);

  // Örnek şikayet verilerini oluştur
  const generateSampleComplaints = (patient) => {
    const baseComplaints = [
      {
        id: 1,
        complaintType: 'Baş Ağrısı',
        description: 'Son 3 gündür sürekli baş ağrısı yaşıyorum. Özellikle sabahları daha şiddetli oluyor. Ağrı kesici aldığımda geçiyor ama tekrar başlıyor.',
        severity: 'moderate',
        duration: '3 gün',
        symptoms: 'Baş ağrısı, Mide bulantısı, Işık hassasiyeti',
        emergency: false,
        urgency: 'SOON',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).getTime(),
        additionalNotes: 'Stresli bir dönemden geçiyorum, iş yoğunluğu fazla.'
      },
      {
        id: 2,
        complaintType: 'Göğüs Ağrısı',
        description: 'Dün akşam göğsümde sıkışma hissi yaşadım. Nefes alırken zorlanıyorum. Ağrı sol koluma da yayılıyor.',
        severity: 'severe',
        duration: '1 gün',
        symptoms: 'Göğüs ağrısı, Nefes darlığı, Sol kol ağrısı',
        emergency: true,
        urgency: 'IMMEDIATE',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).getTime(),
        additionalNotes: 'Ailemde kalp hastalığı öyküsü var.'
      },
      {
        id: 3,
        complaintType: 'Karın Ağrısı',
        description: 'Karnımın sağ alt tarafında keskin bir ağrı var. Yemek yedikten sonra daha da artıyor. Mide bulantısı da var.',
        severity: 'moderate',
        duration: '5 gün',
        symptoms: 'Karın ağrısı, Mide bulantısı, İştahsızlık',
        emergency: false,
        urgency: 'URGENT',
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).getTime(),
        additionalNotes: 'Son zamanlarda yemek yeme alışkanlıklarım değişti.'
      },
      {
        id: 4,
        complaintType: 'Yorgunluk',
        description: 'Sürekli yorgun hissediyorum. Uyusam bile dinlenmiş kalkmıyorum. Konsantrasyonum da azaldı.',
        severity: 'mild',
        duration: '2 hafta',
        symptoms: 'Yorgunluk, Uyku bozukluğu, Konsantrasyon güçlüğü',
        emergency: false,
        urgency: 'ROUTINE',
        timestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).getTime(),
        additionalNotes: 'Çalışma saatlerim uzun, düzenli egzersiz yapamıyorum.'
      },
      {
        id: 5,
        complaintType: 'Eklem Ağrısı',
        description: 'Dizlerimde ve belimde sürekli ağrı var. Özellikle sabah kalktığımda çok sert oluyor. Hareket ettikçe azalıyor.',
        severity: 'moderate',
        duration: '1 ay',
        symptoms: 'Diz ağrısı, Bel ağrısı, Sabah sertliği',
        emergency: false,
        urgency: 'SOON',
        timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).getTime(),
        additionalNotes: 'Yaşım ilerledikçe bu ağrılar artıyor.'
      }
    ];

    // Hasta adına göre kişiselleştir
    return baseComplaints.map(complaint => ({
      ...complaint,
      patientName: `${patient.name} ${patient.surname}`,
      patientId: patient.id
    }));
  };

  const handlePatientSelect = (patient) => {
    console.log('Patient selected:', patient);
    setSelectedPatient(patient);
    setActiveTab('overview'); // Hasta seçildiğinde otomatik olarak genel bakış sekmesini aç
  };

  const handleDiseaseFilter = (disease) => {
    if (selectedDiseases.includes(disease)) {
      setSelectedDiseases(selectedDiseases.filter(d => d !== disease));
    } else {
      setSelectedDiseases([...selectedDiseases, disease]);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedDiseases([]);
  };

  const handleApprovalChange = (approvalData) => {
    if (selectedPatient && approvalData) {
      auditLogger.logApprovalChange(
        selectedPatient.id, 
        approvalData.action || approvalData.type, 
        approvalData.confidence || 0, 
        approvalData.feedback || ''
      );
    }
  };

  const handleMedicationUpdate = (medicationId, newData) => {
    if (selectedPatient) {
      const oldMedication = selectedPatient.medications.find(med => med.id === medicationId);
      if (oldMedication) {
        auditLogger.logMedicationChange(selectedPatient.id, medicationId, oldMedication, newData);
        
        // Hasta verilerini güncelle
        const updatedPatients = patients.map(patient => {
          if (patient.id === selectedPatient.id) {
            return {
              ...patient,
              medications: patient.medications.map(med => 
                med.id === medicationId ? { ...med, ...newData } : med
              )
            };
          }
          return patient;
        });
        setPatients(updatedPatients);
        setSelectedPatient(updatedPatients.find(p => p.id === selectedPatient.id));
      }
    }
  };

  return (
    <Container fluid>
      {/* Üst Panel - Hasta Özet Kartı */}
      {selectedPatient && (
        <Row className="mb-4">
          <Col>
            <PatientSummaryCard patient={selectedPatient} aiSummary={aiSummary} />
          </Col>
        </Row>
      )}

      {/* Ana Panel */}
      <Row>
        {/* Sol Panel - Hasta Listesi */}
        <Col lg={4} md={12}>
          <PatientList
            patients={filteredPatients}
            selectedPatient={selectedPatient}
            onPatientSelect={handlePatientSelect}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            allDiseases={allDiseases}
            selectedDiseases={selectedDiseases}
            onDiseaseFilter={handleDiseaseFilter}
            onClearFilters={clearFilters}
          />
        </Col>

        {/* Orta Panel - Reconciled Medication List */}
        <Col lg={5} md={12}>
          {selectedPatient ? (
            <div>
              <ReconciledMedicationList
                patient={selectedPatient}
                onMedicationUpdate={handleMedicationUpdate}
              />
              <div className="mt-4">
                <AdvancedTimeline patient={selectedPatient} />
              </div>
            </div>
          ) : (
            <div className="main-content">
              <div className="text-center text-muted py-5">
                <h4>Hasta Seçiniz</h4>
                <p>Detayları görüntülemek için sol panelden bir hasta seçin</p>
              </div>
            </div>
          )}
        </Col>

        {/* Sağ Panel - AI Analiz */}
        <Col lg={3} md={12}>
          <AdvancedAIPanel
            patient={selectedPatient}
            aiSummary={aiSummary}
            drugInteractions={drugInteractions}
            onApprovalChange={handleApprovalChange}
          />
        </Col>
      </Row>


      {/* Tab Navigation - Sadece hasta seçildikten sonra görünür */}
      {selectedPatient && (
        <Row className="mt-2">
          <Col>
            <div className="d-flex justify-content-center gap-1 mb-2" style={{flexWrap: 'nowrap', overflowX: 'auto'}}>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => setActiveTab('risk')}
                style={{minWidth: '50px', padding: '3px 6px', fontSize: '10px', whiteSpace: 'nowrap'}}
              >
                <Shield size={10} />
                <span className="ms-1">Risk</span>
              </button>
              <button
                className={`btn btn-outline-primary btn-sm ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => {
                  console.log('Overview tab clicked, selectedPatient:', selectedPatient);
                  setActiveTab('overview');
                }}
                style={{minWidth: '45px', padding: '3px 5px', fontSize: '10px', whiteSpace: 'nowrap'}}
              >
                <Activity size={10} />
                <span className="ms-1">Genel</span>
              </button>
              <button
                className={`btn btn-outline-secondary btn-sm ${activeTab === 'appointments' ? 'active' : ''}`}
                onClick={() => setActiveTab('appointments')}
                style={{minWidth: '45px', padding: '3px 5px', fontSize: '10px', whiteSpace: 'nowrap'}}
              >
                <Calendar size={10} />
                <span className="ms-1">Randevu</span>
              </button>
              <button
                className={`btn btn-outline-secondary btn-sm ${activeTab === 'prescriptions' ? 'active' : ''}`}
                onClick={() => setActiveTab('prescriptions')}
                style={{minWidth: '45px', padding: '3px 5px', fontSize: '10px', whiteSpace: 'nowrap'}}
              >
                <Pill size={10} />
                <span className="ms-1">Reçete</span>
              </button>
              <button
                className={`btn btn-outline-secondary btn-sm ${activeTab === 'lab' ? 'active' : ''}`}
                onClick={() => setActiveTab('lab')}
                style={{minWidth: '45px', padding: '3px 5px', fontSize: '10px', whiteSpace: 'nowrap'}}
              >
                <ActivityIcon size={10} />
                <span className="ms-1">Lab</span>
              </button>
              <button
                className={`btn btn-outline-secondary btn-sm ${activeTab === 'analytics' ? 'active' : ''}`}
                onClick={() => setActiveTab('analytics')}
                style={{minWidth: '45px', padding: '3px 5px', fontSize: '10px', whiteSpace: 'nowrap'}}
              >
                <BarChart3 size={10} />
                <span className="ms-1">Analiz</span>
              </button>
              <button
                className={`btn btn-outline-secondary btn-sm ${activeTab === 'complaints' ? 'active' : ''}`}
                onClick={() => setActiveTab('complaints')}
                style={{minWidth: '50px', padding: '3px 6px', fontSize: '10px', whiteSpace: 'nowrap'}}
              >
                <MessageSquare size={10} />
                <span className="ms-1">Şikayetler</span>
              </button>
              <button
                className="btn btn-info btn-sm"
                onClick={() => setActiveTab('family')}
                style={{minWidth: '50px', padding: '3px 6px', fontSize: '10px', whiteSpace: 'nowrap'}}
              >
                <Family size={10} />
                <span className="ms-1">Aile</span>
              </button>
              <button
                className={`btn btn-sm ${activeTab === 'genetic' ? 'btn-danger' : 'btn-outline-danger'}`}
                onClick={() => setActiveTab('genetic')}
                style={{
                  minWidth: '80px', 
                  padding: '6px 10px', 
                  fontSize: '11px', 
                  whiteSpace: 'nowrap',
                  fontWeight: '600',
                  background: activeTab === 'genetic' 
                    ? 'linear-gradient(135deg, #dc2626, #b91c1c)' 
                    : 'transparent',
                  border: '2px solid #dc2626',
                  color: activeTab === 'genetic' ? 'white' : '#dc2626',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  boxShadow: activeTab === 'genetic' 
                    ? '0 4px 12px rgba(220,38,38,0.3)' 
                    : 'none'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== 'genetic') {
                    e.target.style.background = '#dc2626';
                    e.target.style.color = 'white';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 4px 12px rgba(220,38,38,0.3)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== 'genetic') {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#dc2626';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }
                }}
              >
                <Dna size={12} style={{ marginRight: '4px' }} />
                <span>Genetik Risk</span>
              </button>
            </div>
          </Col>
        </Row>
      )}

      {/* Tab Content */}
      {console.log('Rendering overview tab:', activeTab === 'overview', 'selectedPatient:', selectedPatient)}
      {activeTab === 'overview' && selectedPatient ? (
        <Row>
          <Col>
            {/* Hasta Genel Bakış Kartı */}
            <div className="gov-card mb-4" style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
            }}>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h4 className="mb-1" style={{ fontWeight: '700', fontSize: '24px' }}>
                    {selectedPatient.name} {selectedPatient.surname}
                  </h4>
                  <p className="mb-0" style={{ opacity: '0.9', fontSize: '16px' }}>
                    Hasta Genel Bakış
                  </p>
                </div>
                <div className="text-end">
                  <div style={{ 
                    background: 'rgba(255,255,255,0.2)', 
                    padding: '8px 12px', 
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    ID: {selectedPatient.id}
                  </div>
                </div>
              </div>
              
              <div className="row g-3">
                <div className="col-md-3">
                  <div style={{ 
                    background: 'rgba(255,255,255,0.15)', 
                    padding: '16px', 
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>
                      {selectedPatient.age}
                    </div>
                    <div style={{ fontSize: '14px', opacity: '0.9' }}>Yaş</div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div style={{ 
                    background: 'rgba(255,255,255,0.15)', 
                    padding: '16px', 
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>
                      {selectedPatient.chronicDiseases.length}
                    </div>
                    <div style={{ fontSize: '14px', opacity: '0.9' }}>Kronik Hastalık</div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div style={{ 
                    background: 'rgba(255,255,255,0.15)', 
                    padding: '16px', 
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>
                      {selectedPatient.medications.length}
                    </div>
                    <div style={{ fontSize: '14px', opacity: '0.9' }}>Aktif İlaç</div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div style={{ 
                    background: 'rgba(255,255,255,0.15)', 
                    padding: '16px', 
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>
                      {selectedPatient.allergies.length}
                    </div>
                    <div style={{ fontSize: '14px', opacity: '0.9' }}>Alerji</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hızlı Erişim Kartları */}
            <div className="row g-3 mb-4">
              <div className="col-md-4">
                <div className="gov-card h-100" style={{ 
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                onClick={() => setShowAuditLog(true)}>
                  <div className="d-flex align-items-center">
                    <div style={{ 
                      background: 'rgba(255,255,255,0.2)', 
                      padding: '12px', 
                      borderRadius: '12px',
                      marginRight: '16px'
                    }}>
                      <FileText size={24} />
                    </div>
                    <div>
                      <h6 className="mb-1" style={{ fontWeight: '600' }}>Audit Log</h6>
                      <p className="mb-0" style={{ fontSize: '14px', opacity: '0.9' }}>
                        Hasta geçmişi ve değişiklikler
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="gov-card h-100" style={{ 
                  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                onClick={() => setShowKPIDashboard(true)}>
                  <div className="d-flex align-items-center">
                    <div style={{ 
                      background: 'rgba(255,255,255,0.2)', 
                      padding: '12px', 
                      borderRadius: '12px',
                      marginRight: '16px'
                    }}>
                      <Target size={24} />
                    </div>
                    <div>
                      <h6 className="mb-1" style={{ fontWeight: '600' }}>KPI Dashboard</h6>
                      <p className="mb-0" style={{ fontSize: '14px', opacity: '0.9' }}>
                        Performans göstergeleri
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="gov-card h-100" style={{ 
                  background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                onClick={() => setShowConsentPanel(true)}>
                  <div className="d-flex align-items-center">
                    <div style={{ 
                      background: 'rgba(255,255,255,0.2)', 
                      padding: '12px', 
                      borderRadius: '12px',
                      marginRight: '16px'
                    }}>
                      <Activity size={24} />
                    </div>
                    <div>
                      <h6 className="mb-1" style={{ fontWeight: '600' }}>Rıza Yönetimi</h6>
                      <p className="mb-0" style={{ fontSize: '14px', opacity: '0.9' }}>
                        Hasta onayları ve izinler
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hasta Detay Özeti */}
            <div className="row g-3">
              <div className="col-md-6">
                <div className="gov-card h-100">
                  <h6 className="mb-3" style={{ color: '#374151', fontWeight: '600' }}>
                    <BarChart3 size={20} className="me-2" />
                    Kronik Hastalıklar
                  </h6>
                  {selectedPatient.chronicDiseases.length > 0 ? (
                    <div className="d-flex flex-wrap gap-2">
                      {selectedPatient.chronicDiseases.map((disease, index) => (
                        <span key={index} className="badge" style={{ 
                          background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                          color: 'white',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '12px'
                        }}>
                          {disease}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted mb-0">Kronik hastalık bulunmuyor</p>
                  )}
                </div>
              </div>
              
              <div className="col-md-6">
                <div className="gov-card h-100">
                  <h6 className="mb-3" style={{ color: '#374151', fontWeight: '600' }}>
                    <Pill size={20} className="me-2" />
                    Aktif İlaçlar
                  </h6>
                  {selectedPatient.medications.length > 0 ? (
                    <div className="d-flex flex-wrap gap-2">
                      {selectedPatient.medications.slice(0, 3).map((medication, index) => (
                        <span key={index} className="badge" style={{ 
                          background: 'linear-gradient(135deg, #4ecdc4, #44a08d)',
                          color: 'white',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '12px'
                        }}>
                          {medication.name}
                        </span>
                      ))}
                      {selectedPatient.medications.length > 3 && (
                        <span className="badge" style={{ 
                          background: '#e5e7eb',
                          color: '#6b7280',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '12px'
                        }}>
                          +{selectedPatient.medications.length - 3} daha
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="text-muted mb-0">Aktif ilaç bulunmuyor</p>
                  )}
                </div>
              </div>
            </div>

            {/* Hızlı Erişim Butonları */}
            <div className="row g-3 mb-4">
              <div className="col-12">
                <div className="gov-card">
                  <h6 className="mb-3" style={{ color: '#374151', fontWeight: '600' }}>
                    <Target size={20} className="me-2" />
                    Hızlı Erişim
                  </h6>
                  <div className="d-flex flex-wrap gap-3">
                    <button
                      className="btn btn-outline-primary"
                      onClick={() => setActiveTab('analytics')}
                      style={{
                        background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                        border: 'none',
                        color: 'white',
                        fontWeight: '600',
                        padding: '12px 24px',
                        borderRadius: '12px',
                        boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
                      }}
                    >
                      <BarChart3 size={18} className="me-2" />
                      Analiz Dashboard
                    </button>
                    
                    
                    <button
                      className="btn btn-outline-info"
                      onClick={() => setActiveTab('family')}
                      style={{
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        border: 'none',
                        color: 'white',
                        fontWeight: '600',
                        padding: '12px 24px',
                        borderRadius: '12px',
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
                      <Users size={18} className="me-2" />
                      Aile Geçmişi
                    </button>
                    
                    <button
                      className="btn btn-outline-success"
                      onClick={() => setActiveTab('prescriptions')}
                      style={{
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        border: 'none',
                        color: 'white',
                        fontWeight: '600',
                        padding: '12px 24px',
                        borderRadius: '12px',
                        boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
                      }}
                    >
                      <Pill size={18} className="me-2" />
                      Reçeteler
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      ) : (
        <Row>
          <Col>
            <div className="gov-card text-center" style={{ padding: '40px' }}>
              <Activity size={48} className="text-muted mb-3" />
              <h5 className="text-muted">
                {!selectedPatient ? 'Lütfen bir hasta seçin' : 'Genel Bakış sekmesi aktif değil'}
              </h5>
              <p className="text-muted">
                {!selectedPatient ? 'Hasta listesinden bir hasta seçerek genel bakış bilgilerini görüntüleyebilirsiniz.' : 'Genel Bakış sekmesine tıklayarak hasta bilgilerini görüntüleyebilirsiniz.'}
              </p>
            </div>
          </Col>
        </Row>
      )}

      {activeTab === 'appointments' && selectedPatient && (
        <Row>
          <Col>
            <AppointmentScheduling 
              patient={selectedPatient}
              onAppointmentUpdate={(appointments) => {
                console.log('Appointments updated:', appointments);
              }}
            />
          </Col>
        </Row>
      )}

      {activeTab === 'prescriptions' && selectedPatient && (
        <Row>
          <Col>
            <PrescriptionManagement 
              patient={selectedPatient}
              onPrescriptionUpdate={(prescriptions) => {
                console.log('Prescriptions updated:', prescriptions);
              }}
            />
          </Col>
        </Row>
      )}

      {activeTab === 'lab' && selectedPatient && (
        <Row>
          <Col>
            <LabResultsIntegration 
              patient={selectedPatient}
              onLabResultUpdate={(labResults) => {
                console.log('Lab results updated:', labResults);
              }}
            />
          </Col>
        </Row>
      )}

      {activeTab === 'analytics' && (
        <Row>
          <Col>
            <DashboardAnalytics 
              patient={selectedPatient}
              allPatients={patients}
              onFamilyHistoryClick={() => {
                console.log('Aile Geçmişi tıklama fonksiyonu çağrıldı, activeTab family olarak ayarlanıyor');
                setActiveTab('family');
              }}
            />
          </Col>
        </Row>
      )}

      {activeTab === 'complaints' && selectedPatient && (
        <Row>
          <Col>
            <ComplaintPanel 
              patient={selectedPatient}
              complaints={complaints}
            />
          </Col>
        </Row>
      )}


      {activeTab === 'family' && selectedPatient && (
        <Row>
          <Col>
            <FamilyHistoryPanel 
              patient={selectedPatient}
            />
          </Col>
        </Row>
      )}


      {activeTab === 'risk' && selectedPatient && (
        <Row>
          <Col>
            <RiskAnalysisPanel 
              patient={selectedPatient}
            />
          </Col>
        </Row>
      )}

      {activeTab === 'genetic' && selectedPatient && (
        <Row>
          <Col>
            <GeneticRiskAnalysis 
              patient={selectedPatient}
            />
          </Col>
        </Row>
      )}


      {/* Modals */}
      <AuditLogPanel 
        show={showAuditLog} 
        onHide={() => setShowAuditLog(false)}
        patientId={selectedPatient?.id}
      />
      
      <Modal show={showKPIDashboard} onHide={() => setShowKPIDashboard(false)} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>KPI Dashboard</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <KPIDashboard 
            patients={patients} 
            show={showKPIDashboard} 
            onHide={() => setShowKPIDashboard(false)}
          />
        </Modal.Body>
      </Modal>

      <Modal show={showConsentPanel} onHide={() => setShowConsentPanel(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Hasta Rızası Yönetimi</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ConsentPanel 
            patient={selectedPatient}
            onConsentUpdate={(consent) => {
              console.log('Consent updated:', consent);
            }}
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default DoctorPanel;