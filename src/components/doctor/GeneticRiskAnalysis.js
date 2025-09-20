import React, { useState, useEffect } from 'react';
import { 
  Dna, 
  Users, 
  AlertTriangle, 
  TrendingUp, 
  Shield, 
  Heart, 
  Brain, 
  Activity,
  ChevronRight,
  Calendar,
  User,
  FileText,
  Zap,
  Target,
  BarChart3
} from 'lucide-react';

const GeneticRiskAnalysis = ({ patient }) => {
  const [familyHistory, setFamilyHistory] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAiAnalysis, setShowAiAnalysis] = useState(false);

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
      'Hipertansiyon', 'Diyabet Tip 2', 'Kalp Hastalığı', 'Kanser', 'Alzheimer',
      'Parkinson', 'Depresyon', 'Anksiyete', 'Migren', 'Astım', 'Osteoporoz',
      'Tiroid Hastalığı', 'Romatoid Artrit', 'Lupus', 'MS', 'Epilepsi'
    ];

    const familyMembers = [
      { relation: 'Baba', name: 'Mehmet', age: 68, status: 'Yaşıyor', diseases: [] },
      { relation: 'Anne', name: 'Fatma', age: 65, status: 'Yaşıyor', diseases: [] },
      { relation: 'Büyükbaba (Baba)', name: 'Ahmet', age: 85, status: 'Vefat', diseases: [] },
      { relation: 'Büyükanne (Baba)', name: 'Ayşe', age: 78, status: 'Vefat', diseases: [] },
      { relation: 'Büyükbaba (Anne)', name: 'Hasan', age: 82, status: 'Vefat', diseases: [] },
      { relation: 'Büyükanne (Anne)', name: 'Zeynep', age: 75, status: 'Vefat', diseases: [] },
      { relation: 'Amca', name: 'Ali', age: 60, status: 'Yaşıyor', diseases: [] },
      { relation: 'Teyze', name: 'Emine', age: 58, status: 'Yaşıyor', diseases: [] },
      { relation: 'Kardeş', name: 'Mustafa', age: 35, status: 'Yaşıyor', diseases: [] }
    ];

    // Her aile üyesine rastgele hastalıklar ata
    familyMembers.forEach(member => {
      const numDiseases = Math.floor(Math.random() * 3); // 0-2 hastalık
      const memberDiseases = [];
      
      for (let i = 0; i < numDiseases; i++) {
        const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
        if (!memberDiseases.includes(randomDisease)) {
          memberDiseases.push(randomDisease);
        }
      }
      
      member.diseases = memberDiseases;
    });

    return {
      patientId: patient.id,
      lastUpdated: new Date().toISOString(),
      familyMembers,
      geneticTests: [
        {
          testName: 'Genetik Predispozisyon Testi',
          date: '2023-10-15',
          results: 'Tamamlandı',
          riskLevel: 'Orta',
          findings: ['APOE4 geni pozitif', 'BRCA1/2 negatif', 'MTHFR mutasyonu']
        },
        {
          testName: 'Kardiyovasküler Risk Paneli',
          date: '2023-09-20',
          results: 'Tamamlandı',
          riskLevel: 'Yüksek',
          findings: ['ACE geni mutasyonu', 'Faktör V Leiden pozitif']
        }
      ],
      lifestyleFactors: {
        smoking: 'Hayır',
        alcohol: 'Ara sıra',
        exercise: 'Haftada 3-4 gün',
        diet: 'Akdeniz diyeti',
        stress: 'Orta seviye'
      }
    };
  };

  // AI analizi yapan fonksiyon
  const performAIAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simüle edilmiş AI analizi
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const analysis = generateAIAnalysis(familyHistory, patient);
    setAiAnalysis(analysis);
    setIsAnalyzing(false);
  };

  // AI analizi oluşturan fonksiyon
  const generateAIAnalysis = (familyHistory, patient) => {
    const allDiseases = [];
    familyHistory.familyMembers.forEach(member => {
      allDiseases.push(...member.diseases);
    });

    // Hastalık sıklığını hesapla
    const diseaseFrequency = {};
    allDiseases.forEach(disease => {
      diseaseFrequency[disease] = (diseaseFrequency[disease] || 0) + 1;
    });

    // En yaygın hastalıkları bul
    const commonDiseases = Object.entries(diseaseFrequency)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([disease, count]) => ({ disease, count }));

    // Risk seviyesini hesapla
    const totalDiseases = allDiseases.length;
    const familySize = familyHistory.familyMembers.length;
    const riskScore = (totalDiseases / familySize) * 100;

    let riskLevel = 'Düşük';
    if (riskScore > 60) riskLevel = 'Yüksek';
    else if (riskScore > 30) riskLevel = 'Orta';

    // Kritik bulgular
    const criticalFindings = [];
    if (diseaseFrequency['Kanser'] >= 2) {
      criticalFindings.push({
        type: 'Kanser Riski',
        severity: 'Yüksek',
        description: 'Ailede 2 veya daha fazla kanser vakası tespit edildi',
        recommendation: 'Düzenli kanser taramaları ve genetik danışmanlık önerilir'
      });
    }

    if (diseaseFrequency['Kalp Hastalığı'] >= 2) {
      criticalFindings.push({
        type: 'Kardiyovasküler Risk',
        severity: 'Yüksek',
        description: 'Ailede yaygın kalp hastalığı öyküsü',
        recommendation: 'Kardiyovasküler risk değerlendirmesi ve yaşam tarzı değişiklikleri'
      });
    }

    if (diseaseFrequency['Diyabet Tip 2'] >= 2) {
      criticalFindings.push({
        type: 'Diyabet Riski',
        severity: 'Orta',
        description: 'Ailede diyabet öyküsü mevcut',
        recommendation: 'Diyabet taraması ve beslenme danışmanlığı'
      });
    }

    // Öneriler
    const recommendations = [
      {
        category: 'Genetik Testler',
        items: [
          'Kapsamlı genetik predispozisyon testi',
          'Kanser risk genleri analizi',
          'Kardiyovasküler risk paneli'
        ]
      },
      {
        category: 'Yaşam Tarzı',
        items: [
          'Düzenli egzersiz programı',
          'Sağlıklı beslenme planı',
          'Stres yönetimi teknikleri',
          'Sigara ve alkol kullanımından kaçınma'
        ]
      },
      {
        category: 'Tıbbi Takip',
        items: [
          'Yıllık kapsamlı sağlık kontrolü',
          'Risk faktörlerine göre özel taramalar',
          'Uzman doktor konsültasyonları',
          'Aile sağlığı geçmişi güncelleme'
        ]
      }
    ];

    return {
      riskLevel,
      riskScore: Math.round(riskScore),
      commonDiseases,
      criticalFindings,
      recommendations,
      summary: `Hasta ${patient.name} ${patient.surname} için genetik risk analizi tamamlandı. Aile geçmişinde ${totalDiseases} farklı hastalık tespit edildi. Risk seviyesi: ${riskLevel}.`,
      nextSteps: [
        'Genetik danışmanlık randevusu planlanmalı',
        'Risk faktörlerine göre özel taramalar yapılmalı',
        'Yaşam tarzı değişiklikleri önerilmeli',
        'Aile üyeleri ile bilgi paylaşımı sağlanmalı'
      ]
    };
  };

  if (!patient) {
    return (
      <div className="gov-card text-center" style={{ padding: '40px' }}>
        <Dna size={48} className="text-muted mb-3" />
        <h5 className="text-muted">Hasta Seçin</h5>
        <p className="text-muted">Genetik risk analizi için lütfen bir hasta seçin</p>
      </div>
    );
  }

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
              <Dna size={28} style={{ marginRight: '12px', color: '#ffd700' }} />
              Genetik Risk Analizi
            </h4>
            <p className="mb-0" style={{ opacity: '0.9', fontSize: '16px' }}>
              {patient?.name} {patient?.surname} - Aile Geçmişi ve Risk Değerlendirmesi
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.3)',
                color: 'white',
                padding: '10px 20px',
                borderRadius: '12px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onClick={performAIAnalysis}
              disabled={isAnalyzing}
            >
              <Zap size={16} />
              {isAnalyzing ? 'Analiz Ediliyor...' : 'AI Analiz'}
            </button>
            {aiAnalysis && (
              <button
                style={{
                  background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                  border: 'none',
                  color: 'white',
                  padding: '10px 20px',
                  borderRadius: '12px',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
                onClick={() => setShowAiAnalysis(true)}
              >
                <BarChart3 size={16} />
                Analiz Sonuçları
              </button>
            )}
          </div>
        </div>
      </div>

      <div style={{ padding: '24px' }}>
        {familyHistory && (
          <>
            {/* Risk Özeti */}
            <div className="row mb-4">
              <div className="col-md-3">
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  padding: '20px',
                  borderRadius: '16px',
                  textAlign: 'center',
                  backdropFilter: 'blur(10px)'
                }}>
                  <Shield size={32} style={{ color: '#ffd700', marginBottom: '8px' }} />
                  <h6 style={{ margin: '0 0 4px 0', fontSize: '14px', opacity: '0.8' }}>Genel Risk</h6>
                  <h4 style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>
                    {aiAnalysis ? aiAnalysis.riskLevel : 'Hesaplanıyor...'}
                  </h4>
                </div>
              </div>
              <div className="col-md-3">
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  padding: '20px',
                  borderRadius: '16px',
                  textAlign: 'center',
                  backdropFilter: 'blur(10px)'
                }}>
                  <Users size={32} style={{ color: '#4ade80', marginBottom: '8px' }} />
                  <h6 style={{ margin: '0 0 4px 0', fontSize: '14px', opacity: '0.8' }}>Aile Üyeleri</h6>
                  <h4 style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>
                    {familyHistory.familyMembers.length}
                  </h4>
                </div>
              </div>
              <div className="col-md-3">
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  padding: '20px',
                  borderRadius: '16px',
                  textAlign: 'center',
                  backdropFilter: 'blur(10px)'
                }}>
                  <Activity size={32} style={{ color: '#f59e0b', marginBottom: '8px' }} />
                  <h6 style={{ margin: '0 0 4px 0', fontSize: '14px', opacity: '0.8' }}>Toplam Hastalık</h6>
                  <h4 style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>
                    {familyHistory.familyMembers.reduce((total, member) => total + member.diseases.length, 0)}
                  </h4>
                </div>
              </div>
              <div className="col-md-3">
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  padding: '20px',
                  borderRadius: '16px',
                  textAlign: 'center',
                  backdropFilter: 'blur(10px)'
                }}>
                  <FileText size={32} style={{ color: '#8b5cf6', marginBottom: '8px' }} />
                  <h6 style={{ margin: '0 0 4px 0', fontSize: '14px', opacity: '0.8' }}>Genetik Testler</h6>
                  <h4 style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>
                    {familyHistory.geneticTests.length}
                  </h4>
                </div>
              </div>
            </div>

            {/* Aile Geçmişi */}
            <div className="row">
              <div className="col-md-8">
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '20px',
                  marginBottom: '20px',
                  backdropFilter: 'blur(10px)'
                }}>
                  <h5 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Users size={20} />
                    Aile Geçmişi
                  </h5>
                  <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                    {familyHistory.familyMembers.map((member, index) => (
                      <div key={index} style={{
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '12px',
                        padding: '16px',
                        marginBottom: '12px',
                        border: '1px solid rgba(255,255,255,0.1)'
                      }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '8px'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <User size={16} />
                            <span style={{ fontWeight: '600', fontSize: '16px' }}>
                              {member.relation} - {member.name}
                            </span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontSize: '14px', opacity: '0.8' }}>
                              {member.age} yaş
                            </span>
                            <span style={{
                              background: member.status === 'Yaşıyor' ? '#4ade80' : '#ef4444',
                              color: 'white',
                              padding: '4px 8px',
                              borderRadius: '8px',
                              fontSize: '12px',
                              fontWeight: '500'
                            }}>
                              {member.status}
                            </span>
                          </div>
                        </div>
                        {member.diseases.length > 0 && (
                          <div>
                            <div style={{ fontSize: '14px', marginBottom: '8px', opacity: '0.8' }}>
                              Hastalıklar:
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                              {member.diseases.map((disease, diseaseIndex) => (
                                <span key={diseaseIndex} style={{
                                  background: 'rgba(255,255,255,0.2)',
                                  color: 'white',
                                  padding: '4px 8px',
                                  borderRadius: '12px',
                                  fontSize: '12px',
                                  fontWeight: '500'
                                }}>
                                  {disease}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                {/* Genetik Testler */}
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '20px',
                  marginBottom: '20px',
                  backdropFilter: 'blur(10px)'
                }}>
                  <h5 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FileText size={20} />
                    Genetik Testler
                  </h5>
                  {familyHistory.geneticTests.map((test, index) => (
                    <div key={index} style={{
                      background: 'rgba(255,255,255,0.05)',
                      borderRadius: '8px',
                      padding: '12px',
                      marginBottom: '8px',
                      border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                      <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '4px' }}>
                        {test.testName}
                      </div>
                      <div style={{ fontSize: '12px', opacity: '0.8', marginBottom: '4px' }}>
                        {test.date} - {test.results}
                      </div>
                      <div style={{
                        background: test.riskLevel === 'Yüksek' ? '#ef4444' : 
                                   test.riskLevel === 'Orta' ? '#f59e0b' : '#4ade80',
                        color: 'white',
                        padding: '2px 6px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        fontWeight: '500',
                        display: 'inline-block'
                      }}>
                        {test.riskLevel} Risk
                      </div>
                    </div>
                  ))}
                </div>

                {/* Yaşam Tarzı Faktörleri */}
                <div style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '20px',
                  backdropFilter: 'blur(10px)'
                }}>
                  <h5 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Heart size={20} />
                    Yaşam Tarzı
                  </h5>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '14px', opacity: '0.8' }}>Sigara:</span>
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>
                        {familyHistory.lifestyleFactors.smoking}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '14px', opacity: '0.8' }}>Alkol:</span>
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>
                        {familyHistory.lifestyleFactors.alcohol}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '14px', opacity: '0.8' }}>Egzersiz:</span>
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>
                        {familyHistory.lifestyleFactors.exercise}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '14px', opacity: '0.8' }}>Beslenme:</span>
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>
                        {familyHistory.lifestyleFactors.diet}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* AI Analiz Modal */}
      {showAiAnalysis && aiAnalysis && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            maxWidth: '800px',
            width: '100%',
            maxHeight: '90vh',
            overflow: 'auto',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
          }}>
            {/* Modal Header */}
            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '24px',
              borderRadius: '20px 20px 0 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: '700' }}>
                  <Brain size={24} style={{ marginRight: '12px', color: '#ffd700' }} />
                  AI Genetik Risk Analizi
                </h4>
                <p style={{ margin: '0', opacity: '0.9' }}>
                  {patient.name} {patient.surname} - Detaylı Risk Değerlendirmesi
                </p>
              </div>
              <button
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  border: 'none',
                  color: 'white',
                  padding: '8px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '20px'
                }}
                onClick={() => setShowAiAnalysis(false)}
              >
                ×
              </button>
            </div>

            <div style={{ padding: '24px' }}>
              {/* Risk Özeti */}
              <div style={{
                background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
                borderRadius: '16px',
                padding: '20px',
                marginBottom: '24px',
                border: '1px solid #e2e8f0'
              }}>
                <h5 style={{ marginBottom: '16px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Shield size={20} />
                  Risk Özeti
                </h5>
                <div className="row">
                  <div className="col-md-4">
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        background: aiAnalysis.riskLevel === 'Yüksek' ? '#ef4444' : 
                                   aiAnalysis.riskLevel === 'Orta' ? '#f59e0b' : '#4ade80',
                        color: 'white',
                        padding: '12px',
                        borderRadius: '12px',
                        fontSize: '18px',
                        fontWeight: '700',
                        marginBottom: '8px'
                      }}>
                        {aiAnalysis.riskLevel}
                      </div>
                      <div style={{ fontSize: '14px', color: '#64748b' }}>Risk Seviyesi</div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        background: '#3b82f6',
                        color: 'white',
                        padding: '12px',
                        borderRadius: '12px',
                        fontSize: '18px',
                        fontWeight: '700',
                        marginBottom: '8px'
                      }}>
                        %{aiAnalysis.riskScore}
                      </div>
                      <div style={{ fontSize: '14px', color: '#64748b' }}>Risk Skoru</div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        background: '#8b5cf6',
                        color: 'white',
                        padding: '12px',
                        borderRadius: '12px',
                        fontSize: '18px',
                        fontWeight: '700',
                        marginBottom: '8px'
                      }}>
                        {aiAnalysis.commonDiseases.length}
                      </div>
                      <div style={{ fontSize: '14px', color: '#64748b' }}>Yaygın Hastalık</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Kritik Bulgular */}
              {aiAnalysis.criticalFindings.length > 0 && (
                <div style={{
                  background: '#fef2f2',
                  borderRadius: '16px',
                  padding: '20px',
                  marginBottom: '24px',
                  border: '1px solid #fecaca'
                }}>
                  <h5 style={{ marginBottom: '16px', color: '#dc2626', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <AlertTriangle size={20} />
                    Kritik Bulgular
                  </h5>
                  {aiAnalysis.criticalFindings.map((finding, index) => (
                    <div key={index} style={{
                      background: 'white',
                      borderRadius: '12px',
                      padding: '16px',
                      marginBottom: '12px',
                      border: '1px solid #fecaca'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '8px'
                      }}>
                        <h6 style={{ margin: '0', color: '#dc2626', fontSize: '16px' }}>
                          {finding.type}
                        </h6>
                        <span style={{
                          background: finding.severity === 'Yüksek' ? '#ef4444' : '#f59e0b',
                          color: 'white',
                          padding: '4px 8px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          {finding.severity}
                        </span>
                      </div>
                      <p style={{ margin: '0 0 8px 0', color: '#374151', fontSize: '14px' }}>
                        {finding.description}
                      </p>
                      <p style={{ margin: '0', color: '#6b7280', fontSize: '13px', fontStyle: 'italic' }}>
                        <strong>Öneri:</strong> {finding.recommendation}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Öneriler */}
              <div style={{
                background: '#f0fdf4',
                borderRadius: '16px',
                padding: '20px',
                marginBottom: '24px',
                border: '1px solid #bbf7d0'
              }}>
                <h5 style={{ marginBottom: '16px', color: '#16a34a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Target size={20} />
                  AI Önerileri
                </h5>
                {aiAnalysis.recommendations.map((category, index) => (
                  <div key={index} style={{ marginBottom: '16px' }}>
                    <h6 style={{ margin: '0 0 8px 0', color: '#16a34a', fontSize: '16px' }}>
                      {category.category}
                    </h6>
                    <ul style={{ margin: '0', paddingLeft: '20px' }}>
                      {category.items.map((item, itemIndex) => (
                        <li key={itemIndex} style={{ marginBottom: '4px', color: '#374151', fontSize: '14px' }}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Sonraki Adımlar */}
              <div style={{
                background: '#fffbeb',
                borderRadius: '16px',
                padding: '20px',
                border: '1px solid #fed7aa'
              }}>
                <h5 style={{ marginBottom: '16px', color: '#d97706', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <TrendingUp size={20} />
                  Sonraki Adımlar
                </h5>
                <ul style={{ margin: '0', paddingLeft: '20px' }}>
                  {aiAnalysis.nextSteps.map((step, index) => (
                    <li key={index} style={{ marginBottom: '8px', color: '#374151', fontSize: '14px' }}>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeneticRiskAnalysis;




