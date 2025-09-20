import React, { useState, useMemo } from 'react';
import { Users, Search, Eye, Filter, Calendar, Phone, Hash, Heart, AlertCircle, Clock, User, MapPin } from 'lucide-react';

const PatientList = ({ patients, selectedPatient, onPatientSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDisease, setSelectedDisease] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [ageFilter, setAgeFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Hastalık listesini oluştur
  const diseases = useMemo(() => {
    const diseaseSet = new Set();
    patients.forEach(patient => {
      if (patient.chronicDiseases) {
        patient.chronicDiseases.forEach(disease => diseaseSet.add(disease));
      }
    });
    return Array.from(diseaseSet);
  }, [patients]);

  // Filtrelenmiş ve sıralanmış hasta listesi
  const filteredPatients = useMemo(() => {
    let filtered = patients.filter(patient => {
      // Güvenli arama - undefined kontrolü
      const name = patient.name || '';
      const surname = patient.surname || '';
      const tc = patient.tc || '';
      const phone = patient.phone || '';
      
      const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           surname.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tc.includes(searchTerm) ||
                           phone.includes(searchTerm);
      
      const matchesDisease = selectedDisease === 'all' || 
                            (patient.chronicDiseases && patient.chronicDiseases.includes(selectedDisease));
      
      const matchesAge = ageFilter === 'all' || 
                        (ageFilter === '0-18' && patient.age <= 18) ||
                        (ageFilter === '19-35' && patient.age >= 19 && patient.age <= 35) ||
                        (ageFilter === '36-50' && patient.age >= 36 && patient.age <= 50) ||
                        (ageFilter === '51-65' && patient.age >= 51 && patient.age <= 65) ||
                        (ageFilter === '65+' && patient.age > 65);
      
      return matchesSearch && matchesDisease && matchesAge;
    });

    // Sıralama
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return (a.name + ' ' + a.surname).localeCompare(b.name + ' ' + b.surname);
        case 'age':
          return b.age - a.age;
        case 'diseases':
          return (b.chronicDiseases?.length || 0) - (a.chronicDiseases?.length || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [patients, searchTerm, selectedDisease, ageFilter, sortBy]);

  return (
    <div style={{
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      borderRadius: '20px',
      padding: '24px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
      border: '1px solid rgba(255,255,255,0.2)'
    }}>
      {/* Modern Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
        paddingBottom: '16px',
        borderBottom: '2px solid rgba(0,0,0,0.1)'
      }}>
        <div>
          <h4 style={{
            margin: 0,
            fontSize: '24px',
            fontWeight: '700',
            color: '#1e293b',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              padding: '8px',
              borderRadius: '12px',
              color: 'white'
            }}>
              <Users size={20} />
            </div>
            Hasta Listesi
          </h4>
          <p style={{
            margin: '4px 0 0 0',
            color: '#64748b',
            fontSize: '14px'
          }}>
            Toplam {patients.length} hasta • {filteredPatients.length} görüntüleniyor
          </p>
        </div>
        
        <div style={{
          display: 'flex',
          gap: '12px',
          alignItems: 'center'
        }}>
          <button
            style={{
              background: showFilters ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)' : 'rgba(59,130,246,0.1)',
              color: showFilters ? 'white' : '#3b82f6',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={16} />
            Filtreler
          </button>
        </div>
      </div>
      
      <div>
        {/* Modern Arama */}
        <div style={{
          position: 'relative',
          marginBottom: '20px'
        }}>
          <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center'
          }}>
            <Search size={20} style={{
              position: 'absolute',
              left: '16px',
              color: '#64748b',
              zIndex: 1
            }} />
            <input
              type="text"
              placeholder="Hasta adı, soyadı, TC veya telefon ile ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px 12px 48px',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '16px',
                outline: 'none',
                transition: 'all 0.3s ease',
                background: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#3b82f6';
                e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e2e8f0';
                e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
              }}
            />
          </div>
        </div>

        {/* Gelişmiş Filtreler */}
        {showFilters && (
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            border: '1px solid #e2e8f0'
          }}>
            <h6 style={{
              margin: '0 0 16px 0',
              fontSize: '16px',
              fontWeight: '600',
              color: '#1e293b',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Filter size={16} />
              Filtreleme Seçenekleri
            </h6>
            
            <div className="row g-3">
              {/* Hastalık Filtresi */}
              <div className="col-md-6">
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '8px'
                }}>
                  Kronik Hastalık
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <button
                    style={{
                      background: selectedDisease === 'all' ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)' : 'rgba(59,130,246,0.1)',
                      color: selectedDisease === 'all' ? 'white' : '#3b82f6',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onClick={() => setSelectedDisease('all')}
                  >
                    Tümü
                  </button>
                  {diseases.map((disease) => (
                    <button
                      key={disease}
                      style={{
                        background: selectedDisease === disease ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)' : 'rgba(59,130,246,0.1)',
                        color: selectedDisease === disease ? 'white' : '#3b82f6',
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onClick={() => setSelectedDisease(disease)}
                    >
                      {disease}
                    </button>
                  ))}
                </div>
              </div>

              {/* Yaş Filtresi */}
              <div className="col-md-6">
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '8px'
                }}>
                  Yaş Aralığı
                </label>
                <select
                  value={ageFilter}
                  onChange={(e) => setAgeFilter(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    outline: 'none',
                    background: 'white'
                  }}
                >
                  <option value="all">Tüm Yaşlar</option>
                  <option value="0-18">0-18 yaş</option>
                  <option value="19-35">19-35 yaş</option>
                  <option value="36-50">36-50 yaş</option>
                  <option value="51-65">51-65 yaş</option>
                  <option value="65+">65+ yaş</option>
                </select>
              </div>

              {/* Sıralama */}
              <div className="col-md-12">
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '8px'
                }}>
                  Sıralama
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    outline: 'none',
                    background: 'white'
                  }}
                >
                  <option value="name">Ada Göre (A-Z)</option>
                  <option value="age">Yaşa Göre (Büyükten Küçüğe)</option>
                  <option value="diseases">Hastalık Sayısına Göre</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Sade Hasta Listesi - Sadece arama yapıldığında görünür */}
        {searchTerm && (
          <div style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            border: '1px solid #e2e8f0',
            overflow: 'hidden'
          }}>
            {filteredPatients.length > 0 ? (
              <div>
                {filteredPatients.map((patient, index) => (
                  <div
                    key={patient.id}
                    style={{
                      padding: '16px 20px',
                      borderBottom: index < filteredPatients.length - 1 ? '1px solid #f1f5f9' : 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      background: selectedPatient?.id === patient.id ? '#f8fafc' : 'transparent',
                      borderLeft: selectedPatient?.id === patient.id ? '4px solid #3b82f6' : '4px solid transparent'
                    }}
                    onClick={() => onPatientSelect(patient)}
                    onMouseEnter={(e) => {
                      if (selectedPatient?.id !== patient.id) {
                        e.target.style.background = '#f8fafc';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedPatient?.id !== patient.id) {
                        e.target.style.background = 'transparent';
                      }
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px'
                      }}>
                        <div style={{
                          background: selectedPatient?.id === patient.id 
                            ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)' 
                            : '#e2e8f0',
                          color: selectedPatient?.id === patient.id ? 'white' : '#64748b',
                          padding: '8px',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <User size={16} />
                        </div>
                        
                        <div>
                          <div style={{
                            fontSize: '16px',
                            fontWeight: '600',
                            color: '#1e293b',
                            marginBottom: '2px'
                          }}>
                            {patient.name} {patient.surname}
                          </div>
                          <div style={{
                            fontSize: '14px',
                            color: '#64748b',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '16px'
                          }}>
                            <span>{patient.age} yaş</span>
                            <span>•</span>
                            <span>{patient.tc}</span>
                            <span>•</span>
                            <span>{patient.phone}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        {patient.chronicDiseases && patient.chronicDiseases.length > 0 && (
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            background: '#fef3c7',
                            color: '#d97706',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '500'
                          }}>
                            <Heart size={12} />
                            {patient.chronicDiseases.length} hastalık
                          </div>
                        )}
                        
                        <div style={{
                          color: selectedPatient?.id === patient.id ? '#3b82f6' : '#64748b',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}>
                          {selectedPatient?.id === patient.id ? 'Seçili' : 'Seç'}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{
                padding: '40px 20px',
                textAlign: 'center',
                color: '#64748b'
              }}>
                <Search size={32} style={{ marginBottom: '12px', opacity: '0.5' }} />
                <div style={{ fontSize: '16px', fontWeight: '500', marginBottom: '4px' }}>
                  Arama kriterlerinize uygun hasta bulunamadı
                </div>
                <div style={{ fontSize: '14px' }}>
                  Farklı arama terimleri deneyebilirsiniz
                </div>
              </div>
            )}
          </div>
        )}

        {/* Arama yapılmadığında gösterilecek mesaj */}
        {!searchTerm && (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              color: '#64748b'
            }}>
              <Search size={40} />
            </div>
            <h5 style={{
              color: '#1e293b',
              marginBottom: '8px',
              fontWeight: '600',
              fontSize: '18px'
            }}>
              Hasta Arama
            </h5>
            <p style={{
              color: '#64748b',
              margin: '0 0 20px 0',
              fontSize: '14px'
            }}>
              Hasta aramak için yukarıdaki arama kutusunu kullanın
            </p>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap'
            }}>
              <span style={{
                background: '#f1f5f9',
                color: '#64748b',
                padding: '6px 12px',
                borderRadius: '16px',
                fontSize: '12px',
                fontWeight: '500'
              }}>
                Ad veya soyad
              </span>
              <span style={{
                background: '#f1f5f9',
                color: '#64748b',
                padding: '6px 12px',
                borderRadius: '16px',
                fontSize: '12px',
                fontWeight: '500'
              }}>
                TC numarası
              </span>
              <span style={{
                background: '#f1f5f9',
                color: '#64748b',
                padding: '6px 12px',
                borderRadius: '16px',
                fontSize: '12px',
                fontWeight: '500'
              }}>
                Telefon numarası
              </span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default PatientList;