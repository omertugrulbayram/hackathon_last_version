import React from 'react';
import { Card, Row, Col, Badge, Alert, ProgressBar } from 'react-bootstrap';
import { Dna, AlertTriangle, TrendingUp, Users, Heart, Activity } from 'lucide-react';
import { analyzeGeneticRisk } from '../../utils/geneticAnalysis';

const GeneticRiskAnalysisPanel = ({ patient }) => {
  if (!patient) {
    return (
      <Alert variant="warning" className="text-center">
        <Dna size={24} className="mb-2" />
        <h5>Genetik risk analizi için hasta seçiniz.</h5>
      </Alert>
    );
  }

  // Genetik risk analizi hesapla
  const geneticAnalysis = analyzeGeneticRisk(patient);

  if (!geneticAnalysis) {
    return (
      <Alert variant="info" className="text-center">
        <Dna size={24} className="mb-2" />
        <h5>Bu hasta için genetik risk analizi yapılamadı.</h5>
        <p className="mb-0">Aile geçmişi bilgileri eksik olabilir.</p>
      </Alert>
    );
  }

  return (
    <div className="genetic-risk-analysis-panel">
      {/* Başlık */}
      <Card className="mb-4 bg-light">
        <Card.Body className="text-center">
          <h2 className="mb-2">
            <Dna size={32} className="me-3" />
            {patient.name} {patient.surname} - Genetik Risk Analizi
          </h2>
          <p className="mb-0">AI destekli genetik risk değerlendirmesi</p>
        </Card.Body>
      </Card>

      {/* Genel Risk ve Aile Geçmişi Özeti */}
      <Card className="mb-4">
        <Card.Header className="bg-primary text-white">
          <h5 className="mb-0">
            <TrendingUp size={20} className="me-2" />
            Genel Risk Değerlendirmesi
          </h5>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <div className="risk-summary">
                <h6>Genel Risk Seviyesi</h6>
                <Badge 
                  bg={geneticAnalysis.overallRisk === 'Yüksek Risk' ? 'danger' : 
                      geneticAnalysis.overallRisk === 'Orta Risk' ? 'warning' : 'success'} 
                  className="fs-4 mb-3"
                  style={{ padding: '10px 20px' }}
                >
                  {geneticAnalysis.overallRisk}
                </Badge>
                <div className="mt-3">
                  <h6>Risk Skoru: {geneticAnalysis.riskScore}/100</h6>
                  <ProgressBar 
                    now={Math.min(geneticAnalysis.riskScore, 100)} 
                    variant={geneticAnalysis.overallRisk === 'Yüksek Risk' ? 'danger' : 
                             geneticAnalysis.overallRisk === 'Orta Risk' ? 'warning' : 'success'}
                    className="mb-2"
                    style={{ height: '20px' }}
                  />
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className="family-summary">
                <h6>Aile Geçmişi Özeti</h6>
                <div className="d-flex justify-content-between mb-2">
                  <span>Genetik Hastalık:</span>
                  <Badge bg="primary" className="fs-6">
                    {patient.familyHistory?.geneticDiseases?.length || 0}
                  </Badge>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Ölüm Sebebi:</span>
                  <Badge bg="warning" className="fs-6">
                    {patient.familyHistory?.causesOfDeath?.length || 0}
                  </Badge>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Ort. Başlangıç Yaşı:</span>
                  <Badge bg="secondary" className="fs-6">
                    {patient.familyHistory?.geneticDiseases?.length > 0 
                      ? Math.round(patient.familyHistory.geneticDiseases.reduce((sum, d) => sum + d.ageOfOnset, 0) / patient.familyHistory.geneticDiseases.length)
                      : 0
                    }
                  </Badge>
                </div>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Yüksek Risk Uyarıları */}
      {geneticAnalysis.overallRisk === 'Yüksek Risk' && (
        <Card className="mb-4 border-danger">
          <Card.Header className="bg-danger text-white">
            <h5 className="mb-0">
              <AlertTriangle size={20} className="me-2" />
              Yüksek Risk Uyarıları
            </h5>
          </Card.Header>
          <Card.Body>
            <ul className="mb-0">
              {geneticAnalysis.diseaseRisks?.map((disease, index) => {
                if (disease.riskPercentage >= 70) {
                  return (
                    <li key={index} className="mb-2">
                      <strong>{disease.disease}</strong> için yüksek genetik risk tespit edildi ({disease.riskPercentage}%)
                    </li>
                  );
                }
                return null;
              })}
            </ul>
          </Card.Body>
        </Card>
      )}

      {/* Hastalık Bazlı Riskler */}
      <Card className="mb-4">
        <Card.Header className="bg-light">
          <h5 className="mb-0">
            <Heart size={20} className="me-2" />
            Hastalık Bazlı Riskler
          </h5>
        </Card.Header>
        <Card.Body>
          <Row>
            {geneticAnalysis.diseaseRisks?.map((disease, index) => (
              <Col md={6} key={index} className="mb-3">
                <Card className="h-100">
                  <Card.Body>
                    <h6 className="card-title">{disease.disease}</h6>
                    <ProgressBar 
                      now={Math.min(disease.riskPercentage, 100)} 
                      variant={disease.riskPercentage >= 70 ? 'danger' : 
                               disease.riskPercentage >= 40 ? 'warning' : 'success'}
                      className="mb-2"
                      style={{ height: '15px' }}
                    />
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-bold">{disease.riskPercentage}% risk</span>
                      <Badge 
                        bg={disease.riskPercentage >= 70 ? 'danger' : 
                            disease.riskPercentage >= 40 ? 'warning' : 'success'}
                      >
                        {disease.riskPercentage >= 70 ? 'YÜKSEK' : 
                         disease.riskPercentage >= 40 ? 'ORTA' : 'DÜŞÜK'}
                      </Badge>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Card.Body>
      </Card>

      {/* AI Önerileri */}
      <Card>
        <Card.Header className="bg-success text-white">
          <h5 className="mb-0">
            <Activity size={20} className="me-2" />
            AI Önerileri
          </h5>
        </Card.Header>
        <Card.Body>
          <Row>
            {geneticAnalysis.recommendations?.map((recommendation, index) => (
              <Col md={6} key={index} className="mb-3">
                <Alert variant="info">
                  <h6 className="alert-heading">{recommendation.category}</h6>
                  <p className="mb-0">{recommendation.description}</p>
                </Alert>
              </Col>
            ))}
          </Row>
          
          {/* Genel Öneriler */}
          <Card className="mt-3">
            <Card.Header>
              <h6 className="mb-0">Genel Sağlık Önerileri</h6>
            </Card.Header>
            <Card.Body>
              <ul className="mb-0">
                <li>Düzenli sağlık kontrolleri yaptırın</li>
                <li>Yaşam tarzı değişiklikleri yapın</li>
                <li>Genetik danışmanlık almayı değerlendirin</li>
                <li>Aile geçmişini güncel tutun</li>
                <li>Risk faktörlerini takip edin</li>
              </ul>
            </Card.Body>
          </Card>
        </Card.Body>
      </Card>
    </div>
  );
};

export default GeneticRiskAnalysisPanel;






