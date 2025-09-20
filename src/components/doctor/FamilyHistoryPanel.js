import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Badge, Alert, ProgressBar, Table, Accordion, Button, Modal, Form } from 'react-bootstrap';
import { 
  Users, 
  Dna, 
  TrendingUp, 
  AlertTriangle, 
  Heart, 
  Activity,
  FileText,
  Calendar,
  User,
  ChevronDown,
  ChevronRight,
  Brain,
  Shield,
  Target,
  Plus,
  Edit,
  Eye,
  BarChart3,
  Zap
} from 'lucide-react';

const FamilyHistoryPanel = ({ patient }) => {
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAiAnalysis, setShowAiAnalysis] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [familyHistory, setFamilyHistory] = useState(null);

  // Aile geçmişi verilerini oluştur
  useEffect(() => {
    if (patient) {
      const generatedFamilyHistory = generateFamilyHistory(patient);
      setFamilyHistory(generatedFamilyHistory);
    }
  }, [patient]);

  // Aile geçmişi verilerini oluşturan fonksiyon
  const generateFamilyHistory = (patient) => {
    const diseases = [
      'Hipertansiyon', 'Diyabet Tip 2', 'Kalp Hastalığı', 'Kanser', 
      'Alzheimer', 'Parkinson', 'Depresyon', 'Anksiyete', 'Osteoporoz',
      'Romatoid Artrit', 'Lupus', 'MS', 'Epilepsi', 'Astım', 'KOAH'
    ];
    
    const relations = [
      'Anne', 'Baba', 'Büyükanne (Anne tarafı)', 'Büyükbaba (Anne tarafı)',
      'Büyükanne (Baba tarafı)', 'Büyükbaba (Baba tarafı)', 'Amca (Baba kardeşi)',
      'Hala (Baba kardeşi)', 'Dayı (Anne kardeşi)', 'Teyze (Anne kardeşi)', 'Kuzen'
    ];
    
    const severities = ['Hafif', 'Orta', 'Şiddetli'];
    const causesOfDeath = ['Kalp Krizi', 'Kanser', 'İnme', 'Diyabet Komplikasyonları', 'Alzheimer', 'Bilinmeyen'];
    
    const geneticDiseases = Array.from({ length: Math.floor(Math.random() * 8) + 3 }, (_, i) => ({
      id: i + 1,
      disease: diseases[Math.floor(Math.random() * diseases.length)],
      relation: relations[Math.floor(Math.random() * relations.length)],
      severity: severities[Math.floor(Math.random() * severities.length)],
      ageOfOnset: Math.floor(Math.random() * 50) + 20,
      notes: `Aile üyesinde ${diseases[Math.floor(Math.random() * diseases.length)]} teşhisi konuldu`,
      geneticMarker: Math.random() > 0.5 ? 'Pozitif' : 'Negatif'
    }));

    const causes = Array.from({ length: Math.floor(Math.random() * 5) + 1 }, (_, i) => ({
      id: i + 1,
      relation: relations[Math.floor(Math.random() * relations.length)],
      cause: causesOfDeath[Math.floor(Math.random() * causesOfDeath.length)],
      age: Math.floor(Math.random() * 50) + 40,
      year: new Date().getFullYear() - Math.floor(Math.random() * 30)
    }));

    return {
      geneticDiseases,
      causesOfDeath: causes,
      familySize: Math.floor(Math.random() * 10) + 5,
      averageAge: Math.floor(Math.random() * 20) + 60,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
  };

  if (!patient) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderRadius: '20px',
        padding: '40px',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }}>
        <Users size={64} className="mb-3" />
        <h4>Hasta Seçiniz</h4>
        <p className="mb-0">Aile geçmişi bilgilerini görmek için bir hasta seçiniz.</p>
      </div>
    );
  }

  if (!familyHistory) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        color: 'white',
        borderRadius: '20px',
        padding: '40px',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }}>
        <Users size={64} className="mb-3" />
        <h4>Aile Geçmişi Yükleniyor...</h4>
        <p className="mb-0">Hasta aile geçmişi bilgileri hazırlanıyor.</p>
      </div>
    );
  }

  // AI Aile Geçmişi Analizi
  const performAIAnalysis = async () => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const analysis = {
        overallRisk: calculateRiskLevel(familyHistory.geneticDiseases),
        geneticPredisposition: analyzeGeneticPredisposition(),
        recommendations: generateFamilyRecommendations(),
        screeningSuggestions: generateScreeningSuggestions(),
        lifestyleAdvice: generateLifestyleAdvice(),
        riskFactors: identifyRiskFactors(),
        preventionStrategies: generatePreventionStrategies()
      };
      
      setAiAnalysis(analysis);
      setIsAnalyzing(false);
      setShowAiAnalysis(true);
    }, 2000);
  };

  const analyzeGeneticPredisposition = () => {
    const highRiskDiseases = familyHistory.geneticDiseases.filter(d => 
      d.severity === 'Şiddetli' && (d.relation === 'Anne' || d.relation === 'Baba')
    );
    
    return {
      level: highRiskDiseases.length > 2 ? 'Yüksek' : highRiskDiseases.length > 0 ? 'Orta' : 'Düşük',
      diseases: highRiskDiseases.map(d => d.disease),
      probability: Math.min(highRiskDiseases.length * 15, 85)
    };
  };

  const generateFamilyRecommendations = () => {
    return [
      {
        category: 'Genetik Test',
        title: 'Genetik Danışmanlık',
        description: 'Aile geçmişinize dayalı genetik test önerilir',
        priority: 'Yüksek'
      },
      {
        category: 'Takip',
        title: 'Düzenli Kontroller',
        description: 'Yılda 2 kez kapsamlı sağlık kontrolü yapılmalı',
        priority: 'Orta'
      },
      {
        category: 'Yaşam Tarzı',
        title: 'Sağlıklı Yaşam',
        description: 'Düzenli egzersiz ve sağlıklı beslenme önemli',
        priority: 'Düşük'
      }
    ];
  };

  const generateScreeningSuggestions = () => {
    const suggestions = [];
    const diseases = familyHistory.geneticDiseases.map(d => d.disease);
    
    if (diseases.includes('Kanser')) {
      suggestions.push('Mamografi, Kolonoskopi, PSA testi');
    }
    if (diseases.includes('Kalp Hastalığı')) {
      suggestions.push('EKG, Eko, Stres testi');
    }
    if (diseases.includes('Diyabet Tip 2')) {
      suggestions.push('Açlık kan şekeri, HbA1c');
    }
    
    return suggestions;
  };

  const generateLifestyleAdvice = () => {
    return [
      'Düzenli fiziksel aktivite (haftada 150 dakika)',
      'Sağlıklı beslenme (Akdeniz diyeti)',
      'Sigara ve alkolden kaçınma',
      'Stres yönetimi teknikleri',
      'Yeterli uyku (7-8 saat)'
    ];
  };

  const identifyRiskFactors = () => {
    const factors = [];
    const diseases = familyHistory.geneticDiseases;
    
    if (diseases.some(d => d.disease === 'Hipertansiyon')) {
      factors.push('Kardiyovasküler risk');
    }
    if (diseases.some(d => d.disease === 'Diyabet Tip 2')) {
      factors.push('Metabolik sendrom riski');
    }
    if (diseases.some(d => d.disease === 'Kanser')) {
      factors.push('Onkoloji riski');
    }
    
    return factors;
  };

  const generatePreventionStrategies = () => {
    return [
      'Erken tanı için düzenli taramalar',
      'Risk faktörlerinin kontrolü',
      'Aile geçmişi takibi',
      'Genetik danışmanlık',
      'Kişiselleştirilmiş tıp yaklaşımı'
    ];
  };

  // Risk seviyesi hesaplama
  const calculateRiskLevel = (diseases) => {
    if (!diseases || diseases.length === 0) return 'Düşük';
    
    const highRiskDiseases = diseases.filter(d => 
      d.severity === 'Şiddetli' || 
      (d.relation === 'Anne' || d.relation === 'Baba') && d.severity === 'Orta'
    );
    
    if (highRiskDiseases.length >= 3) return 'Yüksek';
    if (highRiskDiseases.length >= 1) return 'Orta';
    return 'Düşük';
  };

  const riskLevel = calculateRiskLevel(familyHistory.geneticDiseases);

  const getRiskColor = (level) => {
    switch (level) {
      case 'Yüksek': return 'danger';
      case 'Orta': return 'warning';
      default: return 'success';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Şiddetli': return 'danger';
      case 'Orta': return 'warning';
      case 'Hafif': return 'info';
      default: return 'secondary';
    }
  };

  // Genetik hastalık geçiş oranları
  const getTransmissionRate = (relation, severity) => {
    const baseRates = {
      'Anne': 0.5,
      'Baba': 0.5,
      'Büyükanne (Anne tarafı)': 0.25,
      'Büyükbaba (Anne tarafı)': 0.25,
      'Büyükanne (Baba tarafı)': 0.25,
      'Büyükbaba (Baba tarafı)': 0.25,
      'Amca (Baba kardeşi)': 0.25,
      'Hala (Baba kardeşi)': 0.25,
      'Dayı (Anne kardeşi)': 0.25,
      'Teyze (Anne kardeşi)': 0.25,
      'Kuzen': 0.125
    };

    const severityMultiplier = {
      'Şiddetli': 1.2,
      'Orta': 1.0,
      'Hafif': 0.8
    };

    const baseRate = baseRates[relation] || 0.1;
    const multiplier = severityMultiplier[severity] || 1.0;
    
    return Math.min(Math.round(baseRate * multiplier * 100), 100);
  };

  return (
    <div className="family-history-panel">
      {/* Modern Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderRadius: '20px',
        padding: '32px',
        marginBottom: '32px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '300px',
          height: '300px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <h2 className="mb-2" style={{ fontWeight: '700', fontSize: '32px' }}>
                <Users size={32} style={{ marginRight: '16px' }} />
                {patient.name} {patient.surname} - Aile Geçmişi
              </h2>
              <p className="mb-0" style={{ fontSize: '18px', opacity: '0.9' }}>
                Detaylı genetik ve aile geçmişi analizi
              </p>
            </div>
            <div className="d-flex gap-3">
              <button
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  border: '2px solid rgba(255,255,255,0.3)',
                  color: 'white',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.3)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.2)';
                  e.target.style.transform = 'translateY(0)';
                }}
                onClick={() => setShowAddModal(true)}
              >
                <Plus size={18} />
                Aile Üyesi Ekle
              </button>
              <button
                style={{
                  background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
                  border: 'none',
                  color: 'white',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 8px 20px rgba(79, 172, 254, 0.3)'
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
                    AI Aile Analizi
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Genel Risk Değerlendirmesi */}
      <Card className="mb-4">
        <Card.Header className="bg-light">
          <h5 className="mb-0">
            <Dna size={20} className="me-2" />
            Genel Risk Değerlendirmesi
          </h5>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <div className="text-center">
                <h4 className={`text-${getRiskColor(riskLevel)}`}>
                  {riskLevel} Risk
                </h4>
                <ProgressBar 
                  variant={getRiskColor(riskLevel)} 
                  now={riskLevel === 'Yüksek' ? 80 : riskLevel === 'Orta' ? 50 : 20}
                  className="mb-2"
                />
                <p className="text-muted small">
                  Aile geçmişine dayalı genel risk seviyesi
                </p>
              </div>
            </Col>
            <Col md={6}>
              <div className="text-center">
                <h6 className="text-muted">Toplam Genetik Hastalık</h6>
                <h3 className="text-primary">
                  {familyHistory.geneticDiseases?.length || 0}
                </h3>
                <h6 className="text-muted">Aile Üyesi Ölümü</h6>
                <h3 className="text-danger">
                  {familyHistory.causesOfDeath?.length || 0}
                </h3>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Genetik Hastalıklar */}
      {familyHistory.geneticDiseases && familyHistory.geneticDiseases.length > 0 && (
        <Card className="mb-4">
          <Card.Header className="bg-light">
            <h5 className="mb-0">
              <Heart size={20} className="me-2" />
              Genetik Hastalıklar
            </h5>
          </Card.Header>
          <Card.Body>
            <Accordion>
              {familyHistory.geneticDiseases.map((disease, index) => {
                const transmissionRate = getTransmissionRate(disease.relation, disease.severity);
                return (
                  <Accordion.Item key={index} eventKey={index.toString()}>
                    <Accordion.Header>
                      <div className="d-flex align-items-center w-100">
                        <Badge 
                          bg={getSeverityColor(disease.severity)} 
                          className="me-2"
                        >
                          {disease.severity}
                        </Badge>
                        <strong className="me-2">{disease.disease}</strong>
                        <span className="text-muted me-2">- {disease.relation}</span>
                        <Badge bg="info" className="ms-auto">
                          %{transmissionRate} Geçiş Riski
                        </Badge>
                      </div>
                    </Accordion.Header>
                    <Accordion.Body>
                      <Row>
                        <Col md={6}>
                          <p><strong>Hastalık:</strong> {disease.disease}</p>
                          <p><strong>Akrabalık:</strong> {disease.relation}</p>
                          <p><strong>Başlangıç Yaşı:</strong> {disease.ageOfOnset} yaş</p>
                        </Col>
                        <Col md={6}>
                          <p><strong>Şiddet:</strong> 
                            <Badge 
                              bg={getSeverityColor(disease.severity)} 
                              className="ms-2"
                            >
                              {disease.severity}
                            </Badge>
                          </p>
                          <p><strong>Geçiş Riski:</strong> %{transmissionRate}</p>
                          <ProgressBar 
                            variant={transmissionRate > 50 ? 'danger' : transmissionRate > 25 ? 'warning' : 'success'}
                            now={transmissionRate}
                            className="mt-1"
                          />
                        </Col>
                      </Row>
                    </Accordion.Body>
                  </Accordion.Item>
                );
              })}
            </Accordion>
          </Card.Body>
        </Card>
      )}

      {/* Ölüm Sebepleri */}
      {familyHistory.causesOfDeath && familyHistory.causesOfDeath.length > 0 && (
        <Card className="mb-4">
          <Card.Header className="bg-light">
            <h5 className="mb-0">
              <AlertTriangle size={20} className="me-2" />
              Aile Üyelerinin Ölüm Sebepleri
            </h5>
          </Card.Header>
          <Card.Body>
            <Table responsive striped>
              <thead>
                <tr>
                  <th>Akrabalık</th>
                  <th>Ölüm Sebebi</th>
                  <th>Ölüm Yaşı</th>
                  <th>Yıl</th>
                  <th>Risk Değerlendirmesi</th>
                </tr>
              </thead>
              <tbody>
                {familyHistory.causesOfDeath.map((death, index) => {
                  const isEarlyDeath = death.ageAtDeath < 70;
                  const riskLevel = isEarlyDeath ? 'Yüksek' : 'Orta';
                  return (
                    <tr key={index}>
                      <td>{death.relation}</td>
                      <td>{death.cause}</td>
                      <td>{death.ageAtDeath} yaş</td>
                      <td>{death.year}</td>
                      <td>
                        <Badge bg={isEarlyDeath ? 'danger' : 'warning'}>
                          {riskLevel} Risk
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}

      {/* Yaşam Tarzı Faktörleri */}
      {familyHistory.lifestyleFactors && (
        <Card className="mb-4">
          <Card.Header className="bg-light">
            <h5 className="mb-0">
              <Activity size={20} className="me-2" />
              Yaşam Tarzı Faktörleri
            </h5>
          </Card.Header>
          <Card.Body>
            <Row>
              <Col md={6}>
                <p><strong>Sigara:</strong> {familyHistory.lifestyleFactors.smoking}</p>
                <p><strong>Alkol:</strong> {familyHistory.lifestyleFactors.alcohol}</p>
              </Col>
              <Col md={6}>
                <p><strong>Egzersiz:</strong> {familyHistory.lifestyleFactors.exercise}</p>
                <p><strong>Beslenme:</strong> {familyHistory.lifestyleFactors.diet}</p>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      )}

      {/* Genetik Testler */}
      {familyHistory.geneticTests && familyHistory.geneticTests.length > 0 && (
        <Card className="mb-4">
          <Card.Header className="bg-light">
            <h5 className="mb-0">
              <FileText size={20} className="me-2" />
              Genetik Test Sonuçları
            </h5>
          </Card.Header>
          <Card.Body>
            <Table responsive striped>
              <thead>
                <tr>
                  <th>Test Adı</th>
                  <th>Sonuç</th>
                  <th>Tarih</th>
                  <th>Anlamı</th>
                </tr>
              </thead>
              <tbody>
                {familyHistory.geneticTests.map((test, index) => (
                  <tr key={index}>
                    <td>{test.testName}</td>
                    <td><Badge bg="info">{test.result}</Badge></td>
                    <td>{test.date}</td>
                    <td>{test.significance}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}

      {/* Genel Bilgiler */}
      <Card className="mb-4">
        <Card.Header className="bg-light">
          <h5 className="mb-0">
            <Users size={20} className="me-2" />
            Genel Bilgiler
          </h5>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={4}>
              <p><strong>Etnik Köken:</strong> {familyHistory.ethnicity || 'Belirtilmemiş'}</p>
            </Col>
            <Col md={4}>
              <p><strong>Akraba Evliliği:</strong> {familyHistory.consanguinity || 'Belirtilmemiş'}</p>
            </Col>
            <Col md={4}>
              <p><strong>Genetik Danışmanlık:</strong> {familyHistory.geneticCounseling || 'Alınmamış'}</p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* AI Önerileri */}
      <Card>
        <Card.Header className="bg-primary text-white">
          <h5 className="mb-0">
            <TrendingUp size={20} className="me-2" />
            AI Önerileri
          </h5>
        </Card.Header>
        <Card.Body>
          <Alert variant="info">
            <h6>Genel Öneriler:</h6>
            <ul className="mb-0">
              <li>Düzenli sağlık kontrolleri yaptırın</li>
              <li>Yaşam tarzı değişiklikleri yapın</li>
              <li>Genetik danışmanlık almayı düşünün</li>
              <li>Aile geçmişinizi güncel tutun</li>
            </ul>
          </Alert>
          
          {riskLevel === 'Yüksek' && (
            <Alert variant="danger">
              <h6>Yüksek Risk Uyarısı:</h6>
              <p className="mb-0">
                Aile geçmişinizde yüksek risk faktörleri bulunmaktadır. 
                Mutlaka bir genetik uzmanına danışmanız önerilir.
              </p>
            </Alert>
          )}
        </Card.Body>
      </Card>

      {/* AI Aile Geçmişi Analiz Modal */}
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
                    AI Aile Geçmişi Analizi
                  </h4>
                  <p className="mb-0" style={{ 
                    opacity: '0.9',
                    fontSize: '16px',
                    fontWeight: '500'
                  }}>
                    {patient?.name} {patient?.surname} - Genetik Risk Değerlendirmesi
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
                        {aiAnalysis.overallRisk}
                      </div>
                      <div style={{ fontSize: '12px', opacity: '0.9', marginTop: '4px' }}>
                        Aile geçmişi bazlı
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
                        <Dna size={20} />
                        <span style={{ fontWeight: '600', fontSize: '14px' }}>Genetik Yatkınlık</span>
                      </div>
                      <div style={{ fontSize: '24px', fontWeight: '700' }}>
                        %{aiAnalysis.geneticPredisposition.probability}
                      </div>
                      <div style={{ fontSize: '12px', opacity: '0.9', marginTop: '4px' }}>
                        {aiAnalysis.geneticPredisposition.level} risk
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
                        <Target size={20} />
                        <span style={{ fontWeight: '600', fontSize: '14px' }}>Risk Faktörleri</span>
                      </div>
                      <div style={{ fontSize: '24px', fontWeight: '700' }}>
                        {aiAnalysis.riskFactors.length}
                      </div>
                      <div style={{ fontSize: '12px', opacity: '0.9', marginTop: '4px' }}>
                        Tespit edilen faktör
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
                        AI Önerileri ve Önlemler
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

                {/* Tarama Önerileri */}
                {aiAnalysis.screeningSuggestions.length > 0 && (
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
                            Taramalar
                          </div>
                          Önerilen Tarama Testleri
                        </h5>
                        <div className="row">
                          {aiAnalysis.screeningSuggestions.map((suggestion, index) => (
                            <div key={index} className="col-md-6 mb-2">
                              <div style={{
                                background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
                                padding: '12px 16px',
                                borderRadius: '8px',
                                border: '1px solid #2196f3'
                              }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <BarChart3 size={16} style={{ color: '#2196f3' }} />
                                  <span style={{ fontWeight: '600', color: '#1976d2' }}>
                                    {suggestion}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Yaşam Tarzı Önerileri */}
                <div className="row">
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
                          Yaşam Tarzı
                        </div>
                        Sağlıklı Yaşam Önerileri
                      </h5>
                      <div className="row">
                        {aiAnalysis.lifestyleAdvice.map((advice, index) => (
                          <div key={index} className="col-md-6 mb-2">
                            <div style={{
                              background: 'linear-gradient(135deg, #f3e5f5, #e1bee7)',
                              padding: '12px 16px',
                              borderRadius: '8px',
                              border: '1px solid #9c27b0'
                            }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Heart size={16} style={{ color: '#9c27b0' }} />
                                <span style={{ fontWeight: '500', color: '#7b1fa2' }}>
                                  {advice}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FamilyHistoryPanel;
