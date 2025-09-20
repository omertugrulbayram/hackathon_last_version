import React from 'react';
import { Card, Row, Col, Badge, Alert, ProgressBar, Table, Accordion } from 'react-bootstrap';
import { 
  AlertTriangle, 
  TrendingUp, 
  Heart, 
  Activity,
  Dna,
  Users,
  Shield,
  Target,
  Zap,
  FileText,
  Calendar
} from 'lucide-react';

const RiskAnalysisPanel = ({ patient }) => {
  if (!patient) {
    return (
      <Alert variant="info" className="text-center">
        <Target size={24} className="mb-2" />
        <h5>Risk analizi için hasta seçiniz.</h5>
      </Alert>
    );
  }

  // Risk hesaplama fonksiyonları
  const calculateGeneticRisk = () => {
    if (!patient.familyHistory?.geneticDiseases) return { level: 'Düşük', score: 20, color: 'success' };
    
    const diseases = patient.familyHistory.geneticDiseases;
    let riskScore = 0;
    
    diseases.forEach(disease => {
      const baseRisk = disease.severity === 'Şiddetli' ? 40 : disease.severity === 'Orta' ? 25 : 15;
      const relationMultiplier = disease.relation === 'Anne' || disease.relation === 'Baba' ? 1.5 : 1.0;
      riskScore += baseRisk * relationMultiplier;
    });
    
    const normalizedScore = Math.min(Math.round(riskScore / diseases.length), 100);
    
    if (normalizedScore >= 70) return { level: 'Yüksek', score: normalizedScore, color: 'danger' };
    if (normalizedScore >= 40) return { level: 'Orta', score: normalizedScore, color: 'warning' };
    return { level: 'Düşük', score: normalizedScore, color: 'success' };
  };

  const calculateLifestyleRisk = () => {
    if (!patient.familyHistory?.lifestyleFactors) return { level: 'Düşük', score: 20, color: 'success' };
    
    const factors = patient.familyHistory.lifestyleFactors;
    let riskScore = 0;
    
    // Sigara riski
    if (factors.smoking?.includes('Aktif')) riskScore += 30;
    else if (factors.smoking?.includes('Eski')) riskScore += 15;
    
    // Alkol riski
    if (factors.alcohol?.includes('Sık')) riskScore += 20;
    else if (factors.alcohol?.includes('Ara sıra')) riskScore += 10;
    
    // Egzersiz riski
    if (factors.exercise?.includes('Hiç') || factors.exercise?.includes('Az')) riskScore += 25;
    else if (factors.exercise?.includes('Haftada 2-3')) riskScore += 10;
    
    // Beslenme riski
    if (factors.diet?.includes('Düzensiz') || factors.diet?.includes('Sağlıksız')) riskScore += 20;
    else if (factors.diet?.includes('Orta')) riskScore += 10;
    
    const normalizedScore = Math.min(riskScore, 100);
    
    if (normalizedScore >= 60) return { level: 'Yüksek', score: normalizedScore, color: 'danger' };
    if (normalizedScore >= 30) return { level: 'Orta', score: normalizedScore, color: 'warning' };
    return { level: 'Düşük', score: normalizedScore, color: 'success' };
  };

  const calculateAgeRisk = () => {
    const age = patient.age || 0;
    let riskScore = 0;
    
    if (age >= 65) riskScore = 80;
    else if (age >= 50) riskScore = 60;
    else if (age >= 35) riskScore = 40;
    else if (age >= 18) riskScore = 20;
    else riskScore = 10;
    
    if (riskScore >= 60) return { level: 'Yüksek', score: riskScore, color: 'danger' };
    if (riskScore >= 30) return { level: 'Orta', score: riskScore, color: 'warning' };
    return { level: 'Düşük', score: riskScore, color: 'success' };
  };

  const calculateOverallRisk = () => {
    const genetic = calculateGeneticRisk();
    const lifestyle = calculateLifestyleRisk();
    const age = calculateAgeRisk();
    
    const overallScore = Math.round((genetic.score + lifestyle.score + age.score) / 3);
    
    if (overallScore >= 70) return { level: 'Yüksek', score: overallScore, color: 'danger' };
    if (overallScore >= 40) return { level: 'Orta', score: overallScore, color: 'warning' };
    return { level: 'Düşük', score: overallScore, color: 'success' };
  };

  const geneticRisk = calculateGeneticRisk();
  const lifestyleRisk = calculateLifestyleRisk();
  const ageRisk = calculateAgeRisk();
  const overallRisk = calculateOverallRisk();

  // Risk kategorileri
  const riskCategories = [
    {
      name: 'Genetik Risk',
      risk: geneticRisk,
      icon: <Dna size={20} />,
      description: 'Aile geçmişine dayalı genetik risk faktörleri',
      details: patient.familyHistory?.geneticDiseases?.length || 0 + ' genetik hastalık'
    },
    {
      name: 'Yaşam Tarzı Riski',
      risk: lifestyleRisk,
      icon: <Activity size={20} />,
      description: 'Sigara, alkol, egzersiz ve beslenme alışkanlıkları',
      details: 'Yaşam tarzı faktörleri analiz edildi'
    },
    {
      name: 'Yaş Riski',
      risk: ageRisk,
      icon: <Calendar size={20} />,
      description: 'Yaşa bağlı genel sağlık riskleri',
      details: `${patient.age || 0} yaş`
    }
  ];

  // Öneriler
  const getRecommendations = () => {
    const recommendations = [];
    
    if (geneticRisk.level === 'Yüksek') {
      recommendations.push({
        type: 'danger',
        title: 'Genetik Risk Yüksek',
        message: 'Aile geçmişinizde yüksek risk faktörleri bulunmaktadır. Genetik danışmanlık almanız önerilir.',
        icon: <Dna size={16} />
      });
    }
    
    if (lifestyleRisk.level === 'Yüksek') {
      recommendations.push({
        type: 'warning',
        title: 'Yaşam Tarzı Değişikliği Gerekli',
        message: 'Sağlıklı yaşam alışkanlıkları edinmeniz risk seviyenizi düşürecektir.',
        icon: <Activity size={16} />
      });
    }
    
    if (ageRisk.level === 'Yüksek') {
      recommendations.push({
        type: 'info',
        title: 'Düzenli Kontrol Önemli',
        message: 'Yaşınıza uygun düzenli sağlık kontrolleri yaptırmanız önerilir.',
        icon: <Shield size={16} />
      });
    }
    
    // Genel öneriler
    recommendations.push({
      type: 'success',
      title: 'Genel Sağlık Önerileri',
      message: 'Düzenli egzersiz, sağlıklı beslenme ve düzenli uyku risk seviyenizi düşürür.',
      icon: <Heart size={16} />
    });
    
    return recommendations;
  };

  const recommendations = getRecommendations();

  return (
    <div className="risk-analysis-panel">
      {/* Genel Risk Özeti */}
      <Card className="mb-4">
        <Card.Header className="bg-primary text-white">
          <h4 className="mb-0">
            <Target size={24} className="me-2" />
            Genel Risk Analizi
          </h4>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={8}>
              <div className="text-center mb-3">
                <h2 className={`text-${overallRisk.color} mb-2`}>
                  {overallRisk.level} Risk
                </h2>
                <ProgressBar 
                  variant={overallRisk.color} 
                  now={overallRisk.score}
                  className="mb-2"
                  style={{ height: '20px' }}
                />
                <h4 className="text-muted">{overallRisk.score}% Risk Skoru</h4>
              </div>
            </Col>
            <Col md={4}>
              <div className="text-center">
                <h6 className="text-muted">Hasta Bilgileri</h6>
                <p><strong>Ad:</strong> {patient.name}</p>
                <p><strong>Yaş:</strong> {patient.age}</p>
                <p><strong>Cinsiyet:</strong> {patient.gender}</p>
                <p><strong>Analiz Tarihi:</strong> {new Date().toLocaleDateString('tr-TR')}</p>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Risk Kategorileri */}
      <Row className="mb-4">
        {riskCategories.map((category, index) => (
          <Col md={4} key={index} className="mb-3">
            <Card className="h-100">
              <Card.Header className="bg-light">
                <div className="d-flex align-items-center">
                  {category.icon}
                  <h6 className="mb-0 ms-2">{category.name}</h6>
                </div>
              </Card.Header>
              <Card.Body className="text-center">
                <h4 className={`text-${category.risk.color} mb-2`}>
                  {category.risk.level}
                </h4>
                <ProgressBar 
                  variant={category.risk.color} 
                  now={category.risk.score}
                  className="mb-2"
                />
                <p className="text-muted small mb-1">{category.description}</p>
                <p className="text-muted small">{category.details}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Detaylı Risk Analizi */}
      <Card className="mb-4">
        <Card.Header className="bg-light">
          <h5 className="mb-0">
            <TrendingUp size={20} className="me-2" />
            Detaylı Risk Analizi
          </h5>
        </Card.Header>
        <Card.Body>
          <Accordion>
            {/* Genetik Risk Detayları */}
            <Accordion.Item eventKey="0">
              <Accordion.Header>
                <div className="d-flex align-items-center w-100">
                  <Dna size={16} className="me-2" />
                  <strong>Genetik Risk Faktörleri</strong>
                  <Badge bg={geneticRisk.color} className="ms-auto">
                    {geneticRisk.level}
                  </Badge>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                {patient.familyHistory?.geneticDiseases?.length > 0 ? (
                  <Table responsive striped>
                    <thead>
                      <tr>
                        <th>Hastalık</th>
                        <th>Akrabalık</th>
                        <th>Şiddet</th>
                        <th>Risk Skoru</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patient.familyHistory.geneticDiseases.map((disease, index) => {
                        const diseaseRisk = disease.severity === 'Şiddetli' ? 80 : 
                                          disease.severity === 'Orta' ? 50 : 30;
                        return (
                          <tr key={index}>
                            <td>{disease.disease}</td>
                            <td>{disease.relation}</td>
                            <td>
                              <Badge bg={disease.severity === 'Şiddetli' ? 'danger' : 
                                        disease.severity === 'Orta' ? 'warning' : 'info'}>
                                {disease.severity}
                              </Badge>
                            </td>
                            <td>
                              <ProgressBar 
                                variant={diseaseRisk > 60 ? 'danger' : diseaseRisk > 30 ? 'warning' : 'success'}
                                now={diseaseRisk}
                                style={{ width: '60px' }}
                              />
                              <span className="ms-2">{diseaseRisk}%</span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                ) : (
                  <Alert variant="info">Genetik hastalık bilgisi bulunmamaktadır.</Alert>
                )}
              </Accordion.Body>
            </Accordion.Item>

            {/* Yaşam Tarzı Risk Detayları */}
            <Accordion.Item eventKey="1">
              <Accordion.Header>
                <div className="d-flex align-items-center w-100">
                  <Activity size={16} className="me-2" />
                  <strong>Yaşam Tarzı Faktörleri</strong>
                  <Badge bg={lifestyleRisk.color} className="ms-auto">
                    {lifestyleRisk.level}
                  </Badge>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                {patient.familyHistory?.lifestyleFactors ? (
                  <Row>
                    <Col md={6}>
                      <p><strong>Sigara:</strong> {patient.familyHistory.lifestyleFactors.smoking}</p>
                      <p><strong>Alkol:</strong> {patient.familyHistory.lifestyleFactors.alcohol}</p>
                    </Col>
                    <Col md={6}>
                      <p><strong>Egzersiz:</strong> {patient.familyHistory.lifestyleFactors.exercise}</p>
                      <p><strong>Beslenme:</strong> {patient.familyHistory.lifestyleFactors.diet}</p>
                    </Col>
                  </Row>
                ) : (
                  <Alert variant="info">Yaşam tarzı bilgisi bulunmamaktadır.</Alert>
                )}
              </Accordion.Body>
            </Accordion.Item>

            {/* Ölüm Sebepleri Analizi */}
            <Accordion.Item eventKey="2">
              <Accordion.Header>
                <div className="d-flex align-items-center w-100">
                  <AlertTriangle size={16} className="me-2" />
                  <strong>Aile Ölüm Sebepleri</strong>
                  <Badge bg="secondary" className="ms-auto">
                    {patient.familyHistory?.causesOfDeath?.length || 0} ölüm
                  </Badge>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                {patient.familyHistory?.causesOfDeath?.length > 0 ? (
                  <Table responsive striped>
                    <thead>
                      <tr>
                        <th>Akrabalık</th>
                        <th>Ölüm Sebebi</th>
                        <th>Ölüm Yaşı</th>
                        <th>Risk Değerlendirmesi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patient.familyHistory.causesOfDeath.map((death, index) => {
                        const isEarlyDeath = death.ageAtDeath < 70;
                        return (
                          <tr key={index}>
                            <td>{death.relation}</td>
                            <td>{death.cause}</td>
                            <td>{death.ageAtDeath} yaş</td>
                            <td>
                              <Badge bg={isEarlyDeath ? 'danger' : 'warning'}>
                                {isEarlyDeath ? 'Yüksek Risk' : 'Orta Risk'}
                              </Badge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                ) : (
                  <Alert variant="info">Aile ölüm bilgisi bulunmamaktadır.</Alert>
                )}
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Card.Body>
      </Card>

      {/* AI Önerileri */}
      <Card>
        <Card.Header className="bg-success text-white">
          <h5 className="mb-0">
            <Zap size={20} className="me-2" />
            AI Önerileri ve Aksiyon Planı
          </h5>
        </Card.Header>
        <Card.Body>
          <Row>
            {recommendations.map((rec, index) => (
              <Col md={6} key={index} className="mb-3">
                <Alert variant={rec.type}>
                  <div className="d-flex align-items-start">
                    {rec.icon}
                    <div className="ms-2">
                      <h6 className="alert-heading">{rec.title}</h6>
                      <p className="mb-0">{rec.message}</p>
                    </div>
                  </div>
                </Alert>
              </Col>
            ))}
          </Row>
          
          {/* Genel Aksiyon Planı */}
          <Card className="mt-3">
            <Card.Header>
              <h6 className="mb-0">Önerilen Aksiyon Planı</h6>
            </Card.Header>
            <Card.Body>
              <ol className="mb-0">
                <li>Düzenli sağlık kontrolleri planlayın</li>
                <li>Yaşam tarzı değişiklikleri yapın</li>
                <li>Genetik danışmanlık almayı değerlendirin</li>
                <li>Aile geçmişini güncel tutun</li>
                <li>Risk faktörlerini takip edin</li>
              </ol>
            </Card.Body>
          </Card>
        </Card.Body>
      </Card>
    </div>
  );
};

export default RiskAnalysisPanel;






