// Genetik Risk Analizi ve Aile Geçmişi Değerlendirme

// Genetik risk faktörleri veritabanı
const GENETIC_RISK_FACTORS = {
  'Diyabet Tip 2': {
    geneticRisk: 0.3, // %30 genetik risk
    lifestyleImpact: 0.7, // %70 yaşam tarzı etkisi
    familyHistoryMultiplier: 2.5, // Aile geçmişi varsa risk 2.5 kat artar
    ageFactors: {
      '0-30': 0.1,
      '31-45': 0.3,
      '46-60': 0.6,
      '61+': 0.8
    }
  },
  'Hipertansiyon': {
    geneticRisk: 0.4,
    lifestyleImpact: 0.6,
    familyHistoryMultiplier: 2.0,
    ageFactors: {
      '0-30': 0.2,
      '31-45': 0.4,
      '46-60': 0.7,
      '61+': 0.9
    }
  },
  'Koroner Kalp Hastalığı': {
    geneticRisk: 0.35,
    lifestyleImpact: 0.65,
    familyHistoryMultiplier: 3.0,
    ageFactors: {
      '0-30': 0.1,
      '31-45': 0.3,
      '46-60': 0.6,
      '61+': 0.8
    }
  },
  'KOAH': {
    geneticRisk: 0.2,
    lifestyleImpact: 0.8,
    familyHistoryMultiplier: 2.0,
    ageFactors: {
      '0-30': 0.1,
      '31-45': 0.2,
      '46-60': 0.5,
      '61+': 0.7
    }
  },
  'Prostat Kanseri': {
    geneticRisk: 0.5,
    lifestyleImpact: 0.5,
    familyHistoryMultiplier: 2.5,
    ageFactors: {
      '0-30': 0.0,
      '31-45': 0.1,
      '46-60': 0.4,
      '61+': 0.8
    }
  },
  'Tiroid Hastalığı': {
    geneticRisk: 0.6,
    lifestyleImpact: 0.4,
    familyHistoryMultiplier: 3.0,
    ageFactors: {
      '0-30': 0.2,
      '31-45': 0.4,
      '46-60': 0.6,
      '61+': 0.7
    }
  },
  'Migren': {
    geneticRisk: 0.7,
    lifestyleImpact: 0.3,
    familyHistoryMultiplier: 4.0,
    ageFactors: {
      '0-30': 0.3,
      '31-45': 0.5,
      '46-60': 0.4,
      '61+': 0.2
    }
  },
  'Obezite': {
    geneticRisk: 0.6,
    lifestyleImpact: 0.4,
    familyHistoryMultiplier: 2.5,
    ageFactors: {
      '0-30': 0.2,
      '31-45': 0.4,
      '46-60': 0.6,
      '61+': 0.5
    }
  },
  'Hiperkolesterolemi': {
    geneticRisk: 0.5,
    lifestyleImpact: 0.5,
    familyHistoryMultiplier: 3.0,
    ageFactors: {
      '0-30': 0.1,
      '31-45': 0.3,
      '46-60': 0.6,
      '61+': 0.8
    }
  },
  'Depresyon': {
    geneticRisk: 0.4,
    lifestyleImpact: 0.6,
    familyHistoryMultiplier: 2.0,
    ageFactors: {
      '0-30': 0.3,
      '31-45': 0.5,
      '46-60': 0.4,
      '61+': 0.3
    }
  },
  'Anksiyete Bozukluğu': {
    geneticRisk: 0.5,
    lifestyleImpact: 0.5,
    familyHistoryMultiplier: 2.5,
    ageFactors: {
      '0-30': 0.4,
      '31-45': 0.5,
      '46-60': 0.3,
      '61+': 0.2
    }
  },
  'Osteoporoz': {
    geneticRisk: 0.6,
    lifestyleImpact: 0.4,
    familyHistoryMultiplier: 2.0,
    ageFactors: {
      '0-30': 0.1,
      '31-45': 0.2,
      '46-60': 0.5,
      '61+': 0.8
    }
  },
  'Romatoid Artrit': {
    geneticRisk: 0.7,
    lifestyleImpact: 0.3,
    familyHistoryMultiplier: 3.0,
    ageFactors: {
      '0-30': 0.2,
      '31-45': 0.4,
      '46-60': 0.6,
      '61+': 0.5
    }
  },
  'Çölyak Hastalığı': {
    geneticRisk: 0.8,
    lifestyleImpact: 0.2,
    familyHistoryMultiplier: 5.0,
    ageFactors: {
      '0-30': 0.4,
      '31-45': 0.3,
      '46-60': 0.2,
      '61+': 0.1
    }
  },
  'Lupus': {
    geneticRisk: 0.7,
    lifestyleImpact: 0.3,
    familyHistoryMultiplier: 4.0,
    ageFactors: {
      '0-30': 0.3,
      '31-45': 0.5,
      '46-60': 0.4,
      '61+': 0.2
    }
  },
  'Akciğer Kanseri': {
    geneticRisk: 0.3,
    lifestyleImpact: 0.7,
    familyHistoryMultiplier: 2.0,
    ageFactors: {
      '0-30': 0.1,
      '31-45': 0.2,
      '46-60': 0.5,
      '61+': 0.8
    }
  },
  'Alkol Bağımlılığı': {
    geneticRisk: 0.6,
    lifestyleImpact: 0.4,
    familyHistoryMultiplier: 3.0,
    ageFactors: {
      '0-30': 0.3,
      '31-45': 0.4,
      '46-60': 0.3,
      '61+': 0.2
    }
  },
  'Böbrek Hastalığı': {
    geneticRisk: 0.4,
    lifestyleImpact: 0.6,
    familyHistoryMultiplier: 2.5,
    ageFactors: {
      '0-30': 0.1,
      '31-45': 0.2,
      '46-60': 0.4,
      '61+': 0.6
    }
  },
  'Göz Hastalığı (Diyabetik Retinopati)': {
    geneticRisk: 0.5,
    lifestyleImpact: 0.5,
    familyHistoryMultiplier: 2.0,
    ageFactors: {
      '0-30': 0.1,
      '31-45': 0.2,
      '46-60': 0.5,
      '61+': 0.7
    }
  }
};

// Yaşam tarzı risk faktörleri
const LIFESTYLE_RISK_FACTORS = {
  smoking: {
    'Aktif sigara içicisi': 0.8,
    'Eski sigara içicisi': 0.4,
    'Hiç içmedi': 0.0
  },
  alcohol: {
    'Günlük': 0.6,
    'Ara sıra': 0.2,
    'Hiç içmez': 0.0
  },
  exercise: {
    'Hiç yapmıyor': 0.6,
    'Haftada 1-2 gün': 0.3,
    'Haftada 3-4 gün': 0.1,
    'Düzenli spor yapıyor': 0.0
  },
  diet: {
    'Düzensiz beslenme': 0.5,
    'Sağlıklı beslenme': 0.0,
    'Vejetaryen beslenme': 0.1
  }
};

// Ana genetik risk analizi fonksiyonu
export const analyzeGeneticRisk = (patient) => {
  if (!patient || !patient.familyHistory) {
    return {
      overallRisk: 'Bilinmiyor',
      riskScore: 0,
      geneticRisks: [],
      recommendations: ['Aile geçmişi bilgisi eksik'],
      warnings: []
    };
  }

  const familyHistory = patient.familyHistory;
  const geneticRisks = [];
  const warnings = [];
  let totalRiskScore = 0;

  // Her hastalık için risk analizi
  Object.keys(GENETIC_RISK_FACTORS).forEach(disease => {
    const riskData = GENETIC_RISK_FACTORS[disease];
    const familyDiseases = familyHistory.geneticDiseases || [];
    const causesOfDeath = familyHistory.causesOfDeath || [];
    
    // Aile geçmişinde bu hastalık var mı?
    const familyHistoryDisease = familyDiseases.find(fd => 
      fd.disease.includes(disease) || disease.includes(fd.disease)
    );
    
    // Ölüm sebepleri arasında bu hastalık var mı?
    const deathFromDisease = causesOfDeath.find(cod => 
      cod.cause.includes(disease) || disease.includes(cod.cause)
    );

    if (familyHistoryDisease || deathFromDisease) {
      // Yaş faktörü hesaplama
      const ageGroup = getAgeGroup(patient.age);
      const ageFactor = riskData.ageFactors[ageGroup] || 0.5;

      // Aile geçmişi riski
      const familyRisk = familyHistoryDisease ? 
        riskData.geneticRisk * riskData.familyHistoryMultiplier : 0;

      // Ölüm riski (daha yüksek risk)
      const deathRisk = deathFromDisease ? 
        riskData.geneticRisk * riskData.familyHistoryMultiplier * 1.5 : 0;

      // Yaşam tarzı riski
      const lifestyleRisk = calculateLifestyleRisk(patient, riskData.lifestyleImpact);

      // Toplam risk hesaplama
      const totalDiseaseRisk = (familyRisk + deathRisk + lifestyleRisk) * ageFactor;
      
      geneticRisks.push({
        disease,
        riskLevel: getRiskLevel(totalDiseaseRisk),
        riskScore: Math.round(totalDiseaseRisk * 100),
        familyHistory: familyHistoryDisease,
        deathHistory: deathFromDisease,
        ageFactor,
        lifestyleRisk: Math.round(lifestyleRisk * 100),
        geneticRisk: Math.round(riskData.geneticRisk * 100),
        recommendations: generateDiseaseRecommendations(disease, totalDiseaseRisk, patient)
      });

      totalRiskScore += totalDiseaseRisk;

      // Yüksek risk uyarıları
      if (totalDiseaseRisk > 0.7) {
        warnings.push({
          type: 'high_risk',
          disease,
          message: `${disease} için yüksek genetik risk tespit edildi (${Math.round(totalDiseaseRisk * 100)}%)`
        });
      }
    }
  });

  // Genel risk seviyesi
  const overallRisk = getOverallRiskLevel(totalRiskScore);
  
  // Genel öneriler
  const recommendations = generateOverallRecommendations(patient, geneticRisks, totalRiskScore);

  return {
    overallRisk,
    riskScore: Math.round(totalRiskScore * 100),
    geneticRisks,
    recommendations,
    warnings,
    familyHistorySummary: generateFamilyHistorySummary(familyHistory)
  };
};

// Yaş grubu belirleme
const getAgeGroup = (age) => {
  if (age <= 30) return '0-30';
  if (age <= 45) return '31-45';
  if (age <= 60) return '46-60';
  return '61+';
};

// Yaşam tarzı riski hesaplama
const calculateLifestyleRisk = (patient, lifestyleImpact) => {
  if (!patient.familyHistory?.lifestyleFactors) return 0;

  const lifestyle = patient.familyHistory.lifestyleFactors;
  let risk = 0;

  // Sigara riski
  const smokingRisk = LIFESTYLE_RISK_FACTORS.smoking[lifestyle.smoking] || 0;
  risk += smokingRisk * 0.3;

  // Alkol riski
  const alcoholRisk = LIFESTYLE_RISK_FACTORS.alcohol[lifestyle.alcohol] || 0;
  risk += alcoholRisk * 0.2;

  // Egzersiz riski
  const exerciseRisk = LIFESTYLE_RISK_FACTORS.exercise[lifestyle.exercise] || 0;
  risk += exerciseRisk * 0.3;

  // Beslenme riski
  const dietRisk = LIFESTYLE_RISK_FACTORS.diet[lifestyle.diet] || 0;
  risk += dietRisk * 0.2;

  return risk * lifestyleImpact;
};

// Risk seviyesi belirleme
const getRiskLevel = (risk) => {
  if (risk >= 0.7) return 'Yüksek';
  if (risk >= 0.4) return 'Orta';
  if (risk >= 0.2) return 'Düşük';
  return 'Çok Düşük';
};

// Genel risk seviyesi
const getOverallRiskLevel = (totalScore) => {
  if (totalScore >= 2.0) return 'Yüksek Risk';
  if (totalScore >= 1.0) return 'Orta Risk';
  if (totalScore >= 0.5) return 'Düşük Risk';
  return 'Minimal Risk';
};

// Hastalık bazlı öneriler
const generateDiseaseRecommendations = (disease, risk, patient) => {
  const recommendations = [];
  
  if (disease === 'Diyabet Tip 2') {
    recommendations.push('Düzenli kan şekeri takibi yapılmalı');
    recommendations.push('Sağlıklı beslenme programı uygulanmalı');
    recommendations.push('Düzenli egzersiz yapılmalı');
    if (risk > 0.6) {
      recommendations.push('Endokrinoloji konsültasyonu önerilir');
    }
  } else if (disease === 'Hipertansiyon') {
    recommendations.push('Tansiyon takibi yapılmalı');
    recommendations.push('Tuz tüketimi sınırlandırılmalı');
    recommendations.push('Stres yönetimi önemli');
    if (risk > 0.6) {
      recommendations.push('Kardiyoloji konsültasyonu önerilir');
    }
  } else if (disease === 'Koroner Kalp Hastalığı') {
    recommendations.push('Kalp sağlığı için düzenli kontroller');
    recommendations.push('Kolesterol seviyeleri takip edilmeli');
    recommendations.push('Sağlıklı yaşam tarzı benimsenmeli');
    if (risk > 0.6) {
      recommendations.push('Kardiyoloji konsültasyonu önerilir');
    }
  } else if (disease === 'KOAH') {
    recommendations.push('Sigara kesinlikle bırakılmalı');
    recommendations.push('Hava kirliliğinden kaçınılmalı');
    recommendations.push('Solunum egzersizleri yapılmalı');
    if (risk > 0.6) {
      recommendations.push('Göğüs hastalıkları konsültasyonu önerilir');
    }
  } else if (disease === 'Prostat Kanseri') {
    recommendations.push('Düzenli PSA testleri yapılmalı');
    recommendations.push('Prostat muayenesi önemli');
    if (risk > 0.6) {
      recommendations.push('Üroloji konsültasyonu önerilir');
    }
  } else if (disease === 'Tiroid Hastalığı') {
    recommendations.push('Tiroid fonksiyon testleri yapılmalı');
    recommendations.push('İyot alımı kontrol edilmeli');
    if (risk > 0.6) {
      recommendations.push('Endokrinoloji konsültasyonu önerilir');
    }
  } else if (disease === 'Migren') {
    recommendations.push('Migren tetikleyicileri belirlenmeli');
    recommendations.push('Düzenli uyku düzeni önemli');
    recommendations.push('Stres yönetimi gerekli');
    if (risk > 0.6) {
      recommendations.push('Nöroloji konsültasyonu önerilir');
    }
  } else if (disease === 'Obezite') {
    recommendations.push('Düzenli egzersiz programı uygulanmalı');
    recommendations.push('Beslenme danışmanlığı alınmalı');
    recommendations.push('Kalori takibi yapılmalı');
    if (risk > 0.6) {
      recommendations.push('Endokrinoloji konsültasyonu önerilir');
    }
  } else if (disease === 'Hiperkolesterolemi') {
    recommendations.push('Kolesterol seviyeleri düzenli takip edilmeli');
    recommendations.push('Sağlıklı beslenme programı uygulanmalı');
    recommendations.push('Düzenli egzersiz yapılmalı');
    if (risk > 0.6) {
      recommendations.push('Kardiyoloji konsültasyonu önerilir');
    }
  } else if (disease === 'Depresyon' || disease === 'Anksiyete Bozukluğu') {
    recommendations.push('Psikolojik destek alınmalı');
    recommendations.push('Stres yönetimi teknikleri öğrenilmeli');
    recommendations.push('Düzenli uyku düzeni önemli');
    if (risk > 0.6) {
      recommendations.push('Psikiyatri konsültasyonu önerilir');
    }
  } else if (disease === 'Osteoporoz') {
    recommendations.push('Kalsiyum ve D vitamini takviyesi alınmalı');
    recommendations.push('Düzenli egzersiz yapılmalı');
    recommendations.push('Kemik yoğunluğu ölçümü yapılmalı');
    if (risk > 0.6) {
      recommendations.push('Ortopedi konsültasyonu önerilir');
    }
  } else if (disease === 'Romatoid Artrit' || disease === 'Lupus') {
    recommendations.push('Romatoloji konsültasyonu önerilir');
    recommendations.push('Anti-inflamatuar beslenme uygulanmalı');
    recommendations.push('Stres yönetimi önemli');
    if (risk > 0.6) {
      recommendations.push('Erken tanı için düzenli kontroller');
    }
  } else if (disease === 'Çölyak Hastalığı') {
    recommendations.push('Glutensiz beslenme uygulanmalı');
    recommendations.push('Gastroenteroloji konsültasyonu önerilir');
    recommendations.push('Besin etiketleri dikkatle okunmalı');
    if (risk > 0.6) {
      recommendations.push('Çölyak testi yapılmalı');
    }
  } else if (disease === 'Akciğer Kanseri') {
    recommendations.push('Sigara kesinlikle bırakılmalı');
    recommendations.push('Hava kirliliğinden kaçınılmalı');
    recommendations.push('Düzenli akciğer kontrolleri yapılmalı');
    if (risk > 0.6) {
      recommendations.push('Göğüs hastalıkları konsültasyonu önerilir');
    }
  } else if (disease === 'Alkol Bağımlılığı') {
    recommendations.push('Alkol tüketimi sınırlandırılmalı');
    recommendations.push('Psikolojik destek alınmalı');
    recommendations.push('Alternatif aktiviteler bulunmalı');
    if (risk > 0.6) {
      recommendations.push('Bağımlılık tedavisi önerilir');
    }
  } else if (disease === 'Böbrek Hastalığı') {
    recommendations.push('Böbrek fonksiyonları düzenli takip edilmeli');
    recommendations.push('Tuz tüketimi sınırlandırılmalı');
    recommendations.push('Yeterli su içilmeli');
    if (risk > 0.6) {
      recommendations.push('Nefroloji konsültasyonu önerilir');
    }
  } else if (disease === 'Göz Hastalığı (Diyabetik Retinopati)') {
    recommendations.push('Düzenli göz muayenesi yapılmalı');
    recommendations.push('Kan şekeri kontrolü önemli');
    recommendations.push('Göz sağlığı için beslenme');
    if (risk > 0.6) {
      recommendations.push('Oftalmoloji konsültasyonu önerilir');
    }
  }

  return recommendations;
};

// Genel öneriler
const generateOverallRecommendations = (patient, geneticRisks, totalScore) => {
  const recommendations = [];

  if (totalScore > 1.5) {
    recommendations.push('Yüksek genetik risk tespit edildi - yakın takip gerekli');
    recommendations.push('Düzenli sağlık kontrolleri yapılmalı');
    recommendations.push('Yaşam tarzı değişiklikleri önemli');
  } else if (totalScore > 0.8) {
    recommendations.push('Orta düzeyde genetik risk mevcut');
    recommendations.push('Düzenli sağlık takibi önerilir');
  } else {
    recommendations.push('Düşük genetik risk - rutin takip yeterli');
  }

  // Yaşam tarzı önerileri
  if (patient.familyHistory?.lifestyleFactors) {
    const lifestyle = patient.familyHistory.lifestyleFactors;
    
    if (lifestyle.smoking !== 'Hiç içmedi') {
      recommendations.push('Sigara bırakma programı önerilir');
    }
    
    if (lifestyle.exercise === 'Hiç yapmıyor' || lifestyle.exercise === 'Haftada 1-2 gün') {
      recommendations.push('Düzenli egzersiz programı başlatılmalı');
    }
    
    if (lifestyle.diet === 'Düzensiz beslenme') {
      recommendations.push('Beslenme danışmanlığı alınmalı');
    }
  }

  return recommendations;
};

// Aile geçmişi özeti
const generateFamilyHistorySummary = (familyHistory) => {
  const summary = {
    geneticDiseases: familyHistory.geneticDiseases?.length || 0,
    causesOfDeath: familyHistory.causesOfDeath?.length || 0,
    highRiskDiseases: [],
    averageAgeOfOnset: 0
  };

  if (familyHistory.geneticDiseases) {
    const ages = familyHistory.geneticDiseases.map(d => d.ageOfOnset);
    summary.averageAgeOfOnset = ages.length > 0 ? 
      Math.round(ages.reduce((a, b) => a + b, 0) / ages.length) : 0;

    // Yüksek risk hastalıkları
    familyHistory.geneticDiseases.forEach(disease => {
      if (disease.severity === 'Şiddetli' || disease.ageOfOnset < 50) {
        summary.highRiskDiseases.push(disease.disease);
      }
    });
  }

  return summary;
};

// Genetik risk raporu oluşturma
export const generateGeneticRiskReport = (patient) => {
  const analysis = analyzeGeneticRisk(patient);
  
  return {
    patient: {
      name: `${patient.name} ${patient.surname}`,
      age: patient.age,
      gender: patient.gender
    },
    analysis,
    reportDate: new Date().toLocaleDateString('tr-TR'),
    reportId: `GRR-${Date.now()}`
  };
};

// Risk karşılaştırması
export const compareGeneticRisks = (patient1, patient2) => {
  const analysis1 = analyzeGeneticRisk(patient1);
  const analysis2 = analyzeGeneticRisk(patient2);

  return {
    patient1: {
      name: `${patient1.name} ${patient1.surname}`,
      riskScore: analysis1.riskScore,
      overallRisk: analysis1.overallRisk
    },
    patient2: {
      name: `${patient2.name} ${patient2.surname}`,
      riskScore: analysis2.riskScore,
      overallRisk: analysis2.overallRisk
    },
    comparison: {
      higherRisk: analysis1.riskScore > analysis2.riskScore ? 
        `${patient1.name} ${patient1.surname}` : 
        `${patient2.name} ${patient2.surname}`,
      riskDifference: Math.abs(analysis1.riskScore - analysis2.riskScore)
    }
  };
};
