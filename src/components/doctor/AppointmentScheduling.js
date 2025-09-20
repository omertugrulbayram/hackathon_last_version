import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, MapPin, Phone, Plus, Edit, Trash2, CheckCircle, XCircle, TrendingUp, Activity, AlertCircle, Target, Zap, Filter, Search, BarChart3, PieChart, ArrowUpRight, ArrowDownRight, Star, Award, Timer, CalendarDays, Users, Stethoscope, Heart, Brain, Eye, Bone, Shield, FileText } from 'lucide-react';

const AppointmentScheduling = ({ patient, onAppointmentUpdate }) => {
  const [appointments, setAppointments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAiAnalysis, setShowAiAnalysis] = useState(false);
  const [showAppointmentDetails, setShowAppointmentDetails] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    type: 'consultation',
    doctor: '',
    notes: '',
    status: 'scheduled',
    department: '',
    priority: 'normal',
    duration: '30',
    location: '',
    contactPhone: ''
  });

  // Örnek randevu verileri
  useEffect(() => {
    const sampleAppointments = [
      {
        id: 1,
        date: '2024-01-15',
        time: '10:00',
        type: 'consultation',
        doctor: 'Dr. Ahmet Yılmaz',
        department: 'Kardiyoloji',
        notes: 'Kontrol muayenesi - EKG ve kan basıncı ölçümü',
        status: 'completed',
        priority: 'high',
        duration: '45',
        location: 'Poliklinik 3A',
        contactPhone: '0532 123 45 67',
        patientId: patient?.id,
        createdAt: new Date('2024-01-10'),
        completedAt: new Date('2024-01-15T10:45:00'),
        symptoms: ['Göğüs ağrısı', 'Nefes darlığı'],
        diagnosis: 'Hipertansiyon kontrolü',
        followUpRequired: true
      },
      {
        id: 2,
        date: '2024-01-20',
        time: '14:30',
        type: 'follow-up',
        doctor: 'Dr. Mehmet Kaya',
        department: 'Nöroloji',
        notes: 'Takip randevusu - MRI sonuçları değerlendirilecek',
        status: 'scheduled',
        priority: 'normal',
        duration: '30',
        location: 'Poliklinik 2B',
        contactPhone: '0532 234 56 78',
        patientId: patient?.id,
        createdAt: new Date('2024-01-12'),
        symptoms: ['Baş ağrısı', 'Baş dönmesi'],
        diagnosis: 'Migren takibi',
        followUpRequired: true
      },
      {
        id: 3,
        date: '2024-01-25',
        time: '09:15',
        type: 'emergency',
        doctor: 'Dr. Ayşe Demir',
        department: 'Acil Tıp',
        notes: 'Acil durum - Şiddetli karın ağrısı',
        status: 'cancelled',
        priority: 'urgent',
        duration: '60',
        location: 'Acil Servis',
        contactPhone: '0532 345 67 89',
        patientId: patient?.id,
        createdAt: new Date('2024-01-24'),
        cancelledAt: new Date('2024-01-25T08:30:00'),
        cancelReason: 'Hasta iyileşti',
        symptoms: ['Karın ağrısı', 'Mide bulantısı'],
        diagnosis: 'Apandisit şüphesi'
      },
      {
        id: 4,
        date: '2024-01-28',
        time: '11:00',
        type: 'surgery',
        doctor: 'Dr. Can Özkan',
        department: 'Genel Cerrahi',
        notes: 'Laparoskopik apendektomi ameliyatı',
        status: 'scheduled',
        priority: 'high',
        duration: '120',
        location: 'Ameliyathane 1',
        contactPhone: '0532 456 78 90',
        patientId: patient?.id,
        createdAt: new Date('2024-01-20'),
        symptoms: ['Karın ağrısı', 'Ateş'],
        diagnosis: 'Akut apandisit',
        followUpRequired: true,
        preOpInstructions: '12 saat aç kalınması gerekiyor'
      },
      {
        id: 5,
        date: '2024-01-30',
        time: '16:00',
        type: 'checkup',
        doctor: 'Dr. Zeynep Arslan',
        department: 'Dahiliye',
        notes: 'Genel sağlık kontrolü ve laboratuvar sonuçları',
        status: 'scheduled',
        priority: 'normal',
        duration: '30',
        location: 'Poliklinik 1A',
        contactPhone: '0532 567 89 01',
        patientId: patient?.id,
        createdAt: new Date('2024-01-25'),
        symptoms: ['Yorgunluk', 'Halsizlik'],
        diagnosis: 'Rutin kontrol',
        followUpRequired: false
      }
    ];
    setAppointments(sampleAppointments);
  }, [patient]);

  const appointmentTypes = [
    { value: 'consultation', label: 'Konsültasyon', color: 'primary', icon: Stethoscope },
    { value: 'follow-up', label: 'Takip', color: 'success', icon: Activity },
    { value: 'emergency', label: 'Acil', color: 'danger', icon: AlertCircle },
    { value: 'surgery', label: 'Ameliyat', color: 'warning', icon: Shield },
    { value: 'checkup', label: 'Kontrol', color: 'info', icon: Heart }
  ];

  const statusOptions = [
    { value: 'scheduled', label: 'Planlandı', color: 'primary' },
    { value: 'completed', label: 'Tamamlandı', color: 'success' },
    { value: 'cancelled', label: 'İptal', color: 'danger' },
    { value: 'rescheduled', label: 'Ertelendi', color: 'warning' }
  ];

  const priorityOptions = [
    { value: 'low', label: 'Düşük', color: 'success' },
    { value: 'normal', label: 'Normal', color: 'primary' },
    { value: 'high', label: 'Yüksek', color: 'warning' },
    { value: 'urgent', label: 'Acil', color: 'danger' }
  ];

  const departments = [
    'Kardiyoloji', 'Nöroloji', 'Acil Tıp', 'Genel Cerrahi', 'Dahiliye', 
    'Ortopedi', 'Göz Hastalıkları', 'Kulak Burun Boğaz', 'Dermatoloji', 
    'Psikiyatri', 'Onkoloji', 'Radyoloji', 'Anesteziyoloji'
  ];

  // AI Analizi fonksiyonları
  const performAIAppointmentAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simüle edilmiş AI analizi
    setTimeout(() => {
      const analysis = generateAppointmentAnalysis(appointments, patient);
      setAiAnalysis(analysis);
      setIsAnalyzing(false);
    }, 2000);
  };

  const generateAppointmentAnalysis = (appointments, patient) => {
    const totalAppointments = appointments.length;
    const completedAppointments = appointments.filter(apt => apt.status === 'completed').length;
    const upcomingAppointments = appointments.filter(apt => apt.status === 'scheduled').length;
    const cancelledAppointments = appointments.filter(apt => apt.status === 'cancelled').length;
    
    const completionRate = totalAppointments > 0 ? (completedAppointments / totalAppointments) * 100 : 0;
    const cancellationRate = totalAppointments > 0 ? (cancelledAppointments / totalAppointments) * 100 : 0;
    
    const urgentAppointments = appointments.filter(apt => apt.priority === 'urgent' || apt.priority === 'high').length;
    const emergencyAppointments = appointments.filter(apt => apt.type === 'emergency').length;
    
    const departmentDistribution = appointments.reduce((acc, apt) => {
      acc[apt.department] = (acc[apt.department] || 0) + 1;
      return acc;
    }, {});
    
    const mostFrequentDepartment = Object.keys(departmentDistribution).reduce((a, b) => 
      departmentDistribution[a] > departmentDistribution[b] ? a : b, '');
    
    const averageDuration = appointments.reduce((sum, apt) => sum + parseInt(apt.duration || 30), 0) / appointments.length;
    
    return {
      summary: {
        totalAppointments,
        completedAppointments,
        upcomingAppointments,
        cancelledAppointments,
        completionRate: Math.round(completionRate),
        cancellationRate: Math.round(cancellationRate)
      },
      insights: [
        {
          type: 'success',
          title: 'Yüksek Tamamlanma Oranı',
          description: `%${Math.round(completionRate)} tamamlanma oranı ile hasta randevu uyumu iyi durumda.`,
          icon: CheckCircle
        },
        {
          type: 'warning',
          title: 'İptal Oranı Yüksek',
          description: `%${Math.round(cancellationRate)} iptal oranı dikkat edilmesi gereken bir durum.`,
          icon: AlertCircle
        },
        {
          type: 'info',
          title: 'Acil Randevu Sayısı',
          description: `${urgentAppointments} yüksek öncelikli, ${emergencyAppointments} acil randevu mevcut.`,
          icon: AlertCircle
        }
      ],
      recommendations: [
        'Hasta ile iletişimi güçlendirerek iptal oranını azaltabilirsiniz.',
        'Randevu öncesi hatırlatma sistemi kurulması önerilir.',
        'Acil randevular için özel takip protokolü oluşturulmalı.',
        'En sık kullanılan bölüm: ' + mostFrequentDepartment
      ],
      trends: [
        {
          name: 'Tamamlanma Oranı',
          value: Math.round(completionRate),
          change: '+5%',
          trend: 'up'
        },
        {
          name: 'Ortalama Süre',
          value: Math.round(averageDuration) + ' dk',
          change: '-2 dk',
          trend: 'down'
        },
        {
          name: 'Aktif Randevular',
          value: upcomingAppointments,
          change: '+1',
          trend: 'up'
        }
      ],
      alerts: appointments.filter(apt => 
        apt.priority === 'urgent' || 
        (apt.status === 'scheduled' && new Date(apt.date) <= new Date(Date.now() + 24 * 60 * 60 * 1000))
      ).map(apt => ({
        type: apt.priority === 'urgent' ? 'danger' : 'warning',
        message: `${apt.type === 'emergency' ? 'Acil' : 'Yaklaşan'} randevu: ${apt.doctor} - ${new Date(apt.date).toLocaleDateString('tr-TR')}`,
        appointment: apt
      }))
    };
  };

  // Filtrelenmiş randevular
  const filteredAppointments = appointments.filter(appointment => {
    const matchesStatus = filterStatus === 'all' || appointment.status === filterStatus;
    const matchesType = filterType === 'all' || appointment.type === filterType;
    const matchesSearch = searchTerm === '' || 
      appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.notes.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesType && matchesSearch;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingAppointment) {
      // Güncelleme
      const updatedAppointments = appointments.map(apt => 
        apt.id === editingAppointment.id 
          ? { ...apt, ...formData }
          : apt
      );
      setAppointments(updatedAppointments);
    } else {
      // Yeni ekleme
      const newAppointment = {
        id: Date.now(),
        ...formData,
        patientId: patient?.id
      };
      setAppointments([...appointments, newAppointment]);
    }

    setShowModal(false);
    setEditingAppointment(null);
    setFormData({
      date: '',
      time: '',
      type: 'consultation',
      doctor: '',
      notes: '',
      status: 'scheduled'
    });
  };

  const handleEdit = (appointment) => {
    setEditingAppointment(appointment);
    setFormData(appointment);
    setShowModal(true);
  };

  const handleDelete = (appointmentId) => {
    if (window.confirm('Bu randevuyu silmek istediğinizden emin misiniz?')) {
      setAppointments(appointments.filter(apt => apt.id !== appointmentId));
    }
  };

  const handleViewAppointment = (appointment) => {
    setSelectedAppointment(appointment);
    setShowAppointmentDetails(true);
  };


  const getTypeColor = (type) => {
    const typeMap = {
      consultation: 'gov-badge-primary',
      'follow-up': 'gov-badge-success',
      emergency: 'gov-badge-danger',
      surgery: 'gov-badge-warning',
      checkup: 'gov-badge-info'
    };
    return typeMap[type] || 'gov-badge-secondary';
  };

  const getTypeLabel = (type) => {
    const typeObj = appointmentTypes.find(t => t.value === type);
    return typeObj ? typeObj.label : type;
  };

  const getStatusLabel = (status) => {
    const statusObj = statusOptions.find(s => s.value === status);
    return statusObj ? statusObj.label : status;
  };

  const getTypeGradient = (type) => {
    const gradients = {
      consultation: '#667eea, #764ba2',
      'follow-up': '#4facfe, #00f2fe',
      emergency: '#ff6b6b, #ee5a24',
      surgery: '#f093fb, #f5576c',
      checkup: '#43e97b, #38f9d7'
    };
    return gradients[type] || '#667eea, #764ba2';
  };

  const getStatusBackground = (status) => {
    const backgrounds = {
      scheduled: 'rgba(33, 150, 243, 0.2)',
      completed: 'rgba(76, 175, 80, 0.2)',
      cancelled: 'rgba(244, 67, 54, 0.2)',
      rescheduled: 'rgba(255, 193, 7, 0.2)'
    };
    return backgrounds[status] || 'rgba(158, 158, 158, 0.2)';
  };

  const getStatusColor = (status) => {
    const colors = {
      scheduled: '#2196f3',
      completed: '#4caf50',
      cancelled: '#f44336',
      rescheduled: '#ff9800'
    };
    return colors[status] || '#9e9e9e';
  };

  const upcomingAppointments = appointments.filter(apt => 
    apt.status === 'scheduled' && new Date(apt.date) >= new Date()
  );

  const completedAppointments = appointments.filter(apt => 
    apt.status === 'completed'
  );

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '20px',
      padding: '0',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      overflow: 'hidden'
    }}>
      {/* Modern Header */}
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
        padding: '24px',
        borderBottom: '1px solid rgba(255,255,255,0.2)'
      }}>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h4 className="mb-1" style={{ 
              color: 'white', 
              fontWeight: '700', 
              fontSize: '28px',
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <Calendar size={32} className="me-3" />
              Randevu Yönetimi
            </h4>
            <p className="mb-0" style={{ 
              color: 'rgba(255,255,255,0.8)', 
              fontSize: '16px' 
            }}>
              {patient ? `${patient.name} ${patient.surname} için randevu takibi` : 'Hasta randevu yönetimi'}
            </p>
          </div>
          <div className="d-flex gap-2">
            <button
              className="btn"
              onClick={performAIAppointmentAnalysis}
              disabled={isAnalyzing}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.3)',
                color: 'white',
                borderRadius: '12px',
                padding: '10px 16px',
                fontWeight: '600',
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
            >
              {isAnalyzing ? (
                <>
                  <div className="spinner-border spinner-border-sm" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  Analiz Ediliyor...
                </>
              ) : (
                <>
                  <Zap size={16} />
                  AI Analiz
                </>
              )}
            </button>
            <button
              className="btn"
              onClick={() => setShowModal(true)}
              style={{
                background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                border: 'none',
                color: 'white',
                borderRadius: '12px',
                padding: '10px 20px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 15px rgba(255,107,107,0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(255,107,107,0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(255,107,107,0.3)';
              }}
            >
              <Plus size={16} />
              Yeni Randevu
            </button>
          </div>
        </div>

        {/* Filtreler ve Arama */}
        <div className="row g-3">
          <div className="col-md-4">
            <div className="position-relative">
              <Search 
                size={16} 
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'rgba(255,255,255,0.6)',
                  zIndex: 1
                }}
              />
              <input
                type="text"
                className="form-control"
                placeholder="Doktor, bölüm veya not ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: 'white',
                  borderRadius: '12px',
                  paddingLeft: '40px',
                  backdropFilter: 'blur(10px)'
                }}
              />
            </div>
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'white',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)'
              }}
            >
              <option value="all" style={{ color: '#333' }}>Tüm Durumlar</option>
              <option value="scheduled" style={{ color: '#333' }}>Planlandı</option>
              <option value="completed" style={{ color: '#333' }}>Tamamlandı</option>
              <option value="cancelled" style={{ color: '#333' }}>İptal</option>
              <option value="rescheduled" style={{ color: '#333' }}>Ertelendi</option>
            </select>
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'white',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)'
              }}
            >
              <option value="all" style={{ color: '#333' }}>Tüm Tipler</option>
              <option value="consultation" style={{ color: '#333' }}>Konsültasyon</option>
              <option value="follow-up" style={{ color: '#333' }}>Takip</option>
              <option value="emergency" style={{ color: '#333' }}>Acil</option>
              <option value="surgery" style={{ color: '#333' }}>Ameliyat</option>
              <option value="checkup" style={{ color: '#333' }}>Kontrol</option>
            </select>
          </div>
          <div className="col-md-2">
            <button
              className="btn w-100"
              onClick={() => setShowAiAnalysis(true)}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.3)',
                color: 'white',
                borderRadius: '12px',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.3)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.2)';
              }}
            >
              <BarChart3 size={16} className="me-1" />
              Analiz
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: '24px', background: 'rgba(255,255,255,0.05)' }}>
        {/* Modern İstatistikler */}
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '16px',
              padding: '20px',
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-4px)';
              e.target.style.background = 'rgba(255,255,255,0.15)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.background = 'rgba(255,255,255,0.1)';
            }}>
              <div style={{ 
                fontSize: '32px', 
                fontWeight: '700', 
                color: 'white',
                marginBottom: '8px',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                {appointments.length}
              </div>
              <div style={{ 
                fontSize: '14px', 
                color: 'rgba(255,255,255,0.8)',
                fontWeight: '600'
              }}>
                Toplam Randevu
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div style={{
              background: 'rgba(76, 175, 80, 0.2)',
              backdropFilter: 'blur(10px)',
              borderRadius: '16px',
              padding: '20px',
              textAlign: 'center',
              border: '1px solid rgba(76, 175, 80, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-4px)';
              e.target.style.background = 'rgba(76, 175, 80, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.background = 'rgba(76, 175, 80, 0.2)';
            }}>
              <div style={{ 
                fontSize: '32px', 
                fontWeight: '700', 
                color: 'white',
                marginBottom: '8px',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                {upcomingAppointments.length}
              </div>
              <div style={{ 
                fontSize: '14px', 
                color: 'rgba(255,255,255,0.8)',
                fontWeight: '600'
              }}>
                Yaklaşan
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div style={{
              background: 'rgba(33, 150, 243, 0.2)',
              backdropFilter: 'blur(10px)',
              borderRadius: '16px',
              padding: '20px',
              textAlign: 'center',
              border: '1px solid rgba(33, 150, 243, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-4px)';
              e.target.style.background = 'rgba(33, 150, 243, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.background = 'rgba(33, 150, 243, 0.2)';
            }}>
              <div style={{ 
                fontSize: '32px', 
                fontWeight: '700', 
                color: 'white',
                marginBottom: '8px',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                {completedAppointments.length}
              </div>
              <div style={{ 
                fontSize: '14px', 
                color: 'rgba(255,255,255,0.8)',
                fontWeight: '600'
              }}>
                Tamamlanan
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div style={{
              background: 'rgba(244, 67, 54, 0.2)',
              backdropFilter: 'blur(10px)',
              borderRadius: '16px',
              padding: '20px',
              textAlign: 'center',
              border: '1px solid rgba(244, 67, 54, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-4px)';
              e.target.style.background = 'rgba(244, 67, 54, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.background = 'rgba(244, 67, 54, 0.2)';
            }}>
              <div style={{ 
                fontSize: '32px', 
                fontWeight: '700', 
                color: 'white',
                marginBottom: '8px',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                {appointments.filter(apt => apt.status === 'cancelled').length}
              </div>
              <div style={{ 
                fontSize: '14px', 
                color: 'rgba(255,255,255,0.8)',
                fontWeight: '600'
              }}>
                İptal
              </div>
            </div>
          </div>
        </div>

        {/* Modern Randevu Listesi */}
        <div className="row g-3">
          {filteredAppointments.length === 0 ? (
            <div className="col-12">
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px',
                padding: '40px',
                textAlign: 'center',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                <Calendar size={64} className="mb-3" style={{ color: 'rgba(255,255,255,0.6)' }} />
                <h5 style={{ color: 'white', marginBottom: '16px' }}>
                  {searchTerm || filterStatus !== 'all' || filterType !== 'all' 
                    ? 'Filtrelere uygun randevu bulunamadı' 
                    : 'Henüz randevu bulunmuyor'
                  }
                </h5>
                <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '24px' }}>
                  {searchTerm || filterStatus !== 'all' || filterType !== 'all'
                    ? 'Farklı filtreler deneyebilir veya arama terimini değiştirebilirsiniz.'
                    : 'İlk randevuyu eklemek için yukarıdaki "Yeni Randevu" butonuna tıklayın.'
                  }
                </p>
                <button
                  className="btn"
                  onClick={() => setShowModal(true)}
                  style={{
                    background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                    border: 'none',
                    color: 'white',
                    borderRadius: '12px',
                    padding: '12px 24px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(255,107,107,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <Plus size={16} />
                  İlk Randevuyu Ekle
                </button>
              </div>
            </div>
          ) : (
            filteredAppointments.map(appointment => {
              const typeInfo = appointmentTypes.find(t => t.value === appointment.type);
              const priorityInfo = priorityOptions.find(p => p.value === appointment.priority);
              const statusInfo = statusOptions.find(s => s.value === appointment.status);
              const IconComponent = typeInfo?.icon || Calendar;
              
              return (
                <div key={appointment.id} className="col-md-6 col-lg-4">
                  <div style={{
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '20px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    transition: 'all 0.3s ease',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-4px)';
                    e.target.style.background = 'rgba(255,255,255,0.15)';
                    e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.background = 'rgba(255,255,255,0.1)';
                    e.target.style.boxShadow = 'none';
                  }}>
                    {/* Öncelik Göstergesi */}
                    {appointment.priority === 'urgent' && (
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        background: 'linear-gradient(135deg, #ff4757, #ff3838)',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '10px',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        Acil
                      </div>
                    )}
                    
                    {/* Randevu Tipi ve Durum */}
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <div style={{
                          background: `linear-gradient(135deg, ${getTypeGradient(appointment.type)})`,
                          padding: '8px',
                          borderRadius: '12px',
                          color: 'white'
                        }}>
                          <IconComponent size={16} />
                        </div>
                        <div>
                          <div style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: 'white'
                          }}>
                            {getTypeLabel(appointment.type)}
                          </div>
                          <div style={{
                            fontSize: '12px',
                            color: 'rgba(255,255,255,0.7)'
                          }}>
                            {appointment.department}
                          </div>
                        </div>
                      </div>
                      <span style={{
                        background: getStatusBackground(appointment.status),
                        color: getStatusColor(appointment.status),
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '11px',
                        fontWeight: '600',
                        textTransform: 'uppercase'
                      }}>
                        {getStatusLabel(appointment.status)}
                      </span>
                    </div>

                    {/* Tarih ve Saat */}
                    <div className="mb-3">
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '4px'
                      }}>
                        <Calendar size={14} style={{ color: 'rgba(255,255,255,0.8)' }} />
                        <span style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: 'white'
                        }}>
                          {new Date(appointment.date).toLocaleDateString('tr-TR', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <Clock size={14} style={{ color: 'rgba(255,255,255,0.8)' }} />
                        <span style={{
                          fontSize: '14px',
                          color: 'rgba(255,255,255,0.8)'
                        }}>
                          {appointment.time} ({appointment.duration} dk)
                        </span>
                      </div>
                    </div>

                    {/* Doktor Bilgisi */}
                    <div className="mb-3">
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '4px'
                      }}>
                        <User size={14} style={{ color: 'rgba(255,255,255,0.8)' }} />
                        <span style={{
                          fontSize: '14px',
                          fontWeight: '600',
                          color: 'white'
                        }}>
                          {appointment.doctor}
                        </span>
                      </div>
                      {appointment.location && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          <MapPin size={12} style={{ color: 'rgba(255,255,255,0.6)' }} />
                          <span style={{
                            fontSize: '12px',
                            color: 'rgba(255,255,255,0.7)'
                          }}>
                            {appointment.location}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Notlar */}
                    {appointment.notes && (
                      <div className="mb-3">
                        <p style={{
                          fontSize: '12px',
                          color: 'rgba(255,255,255,0.8)',
                          margin: '0',
                          lineHeight: '1.4',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}>
                          {appointment.notes}
                        </p>
                      </div>
                    )}

                    {/* Ek Bilgiler */}
                    {(appointment.symptoms || appointment.diagnosis) && (
                      <div className="mb-3">
                        {appointment.symptoms && (
                          <div className="mb-2">
                            <div style={{
                              fontSize: '11px',
                              color: 'rgba(255,255,255,0.6)',
                              marginBottom: '4px',
                              fontWeight: '600'
                            }}>
                              Semptomlar:
                            </div>
                            <div style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: '4px'
                            }}>
                              {appointment.symptoms.slice(0, 2).map((symptom, idx) => (
                                <span key={idx} style={{
                                  background: 'rgba(255,255,255,0.2)',
                                  color: 'white',
                                  padding: '2px 6px',
                                  borderRadius: '8px',
                                  fontSize: '10px'
                                }}>
                                  {symptom}
                                </span>
                              ))}
                              {appointment.symptoms.length > 2 && (
                                <span style={{
                                  background: 'rgba(255,255,255,0.2)',
                                  color: 'white',
                                  padding: '2px 6px',
                                  borderRadius: '8px',
                                  fontSize: '10px'
                                }}>
                                  +{appointment.symptoms.length - 2}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Görüntüle Butonu */}
                    <div className="d-flex justify-content-center">
                      <button
                        className="btn btn-sm w-100"
                        onClick={() => handleViewAppointment(appointment)}
                        style={{
                          background: 'linear-gradient(135deg, #667eea, #764ba2)',
                          border: 'none',
                          color: 'white',
                          borderRadius: '12px',
                          padding: '10px 16px',
                          fontSize: '14px',
                          fontWeight: '600',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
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
                        <Eye size={16} />
                        Detayları Görüntüle
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>

      {/* AI Analizi Modal */}
      {showAiAnalysis && aiAnalysis && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content" style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '20px',
              overflow: 'hidden'
            }}>
              <div className="modal-header" style={{
                background: 'rgba(255,255,255,0.1)',
                borderBottom: '1px solid rgba(255,255,255,0.2)',
                color: 'white'
              }}>
                <h5 className="modal-title" style={{ fontWeight: '700' }}>
                  <BarChart3 size={24} className="me-2" />
                  Randevu AI Analizi
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowAiAnalysis(false)}
                ></button>
              </div>
              <div className="modal-body" style={{ padding: '24px' }}>
                {/* Özet Kartları */}
                <div className="row g-3 mb-4">
                  <div className="col-md-3">
                    <div style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '16px',
                      textAlign: 'center',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: 'white' }}>
                        {aiAnalysis.summary.totalAppointments}
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                        Toplam Randevu
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div style={{
                      background: 'rgba(76, 175, 80, 0.2)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '16px',
                      textAlign: 'center',
                      border: '1px solid rgba(76, 175, 80, 0.3)'
                    }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: 'white' }}>
                        %{aiAnalysis.summary.completionRate}
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                        Tamamlanma Oranı
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div style={{
                      background: 'rgba(244, 67, 54, 0.2)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '16px',
                      textAlign: 'center',
                      border: '1px solid rgba(244, 67, 54, 0.3)'
                    }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: 'white' }}>
                        %{aiAnalysis.summary.cancellationRate}
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                        İptal Oranı
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div style={{
                      background: 'rgba(33, 150, 243, 0.2)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '16px',
                      textAlign: 'center',
                      border: '1px solid rgba(33, 150, 243, 0.3)'
                    }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: 'white' }}>
                        {aiAnalysis.summary.upcomingAppointments}
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                        Yaklaşan Randevu
                      </div>
                    </div>
                  </div>
                </div>

                {/* İçgörüler */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                        <TrendingUp size={20} className="me-2" />
                        Kritik Bulgular
                      </h6>
                      {aiAnalysis.insights.map((insight, index) => (
                        <div key={index} className="mb-3" style={{
                          background: 'rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          padding: '12px',
                          border: '1px solid rgba(255,255,255,0.2)'
                        }}>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '4px'
                          }}>
                            <insight.icon size={16} style={{ color: 'white' }} />
                            <span style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>
                              {insight.title}
                            </span>
                          </div>
                          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', margin: '0' }}>
                            {insight.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                        <Target size={20} className="me-2" />
                        Öneriler
                      </h6>
                      {aiAnalysis.recommendations.map((recommendation, index) => (
                        <div key={index} className="mb-2" style={{
                          background: 'rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          padding: '10px',
                          border: '1px solid rgba(255,255,255,0.2)'
                        }}>
                          <div style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '8px'
                          }}>
                            <div style={{
                              background: 'rgba(76, 175, 80, 0.3)',
                              borderRadius: '50%',
                              width: '20px',
                              height: '20px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              marginTop: '2px'
                            }}>
                              <span style={{ fontSize: '12px', color: 'white', fontWeight: '600' }}>
                                {index + 1}
                              </span>
                            </div>
                            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', margin: '0' }}>
                              {recommendation}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Trendler */}
                <div className="row g-3">
                  <div className="col-md-4">
                    <div style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '16px',
                      textAlign: 'center',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: 'white' }}>
                        {aiAnalysis.trends[0].value}
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                        {aiAnalysis.trends[0].name}
                      </div>
                      <div style={{
                        fontSize: '10px',
                        color: aiAnalysis.trends[0].trend === 'up' ? '#4caf50' : '#f44336',
                        fontWeight: '600'
                      }}>
                        {aiAnalysis.trends[0].change}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '16px',
                      textAlign: 'center',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: 'white' }}>
                        {aiAnalysis.trends[1].value}
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                        {aiAnalysis.trends[1].name}
                      </div>
                      <div style={{
                        fontSize: '10px',
                        color: aiAnalysis.trends[1].trend === 'up' ? '#4caf50' : '#f44336',
                        fontWeight: '600'
                      }}>
                        {aiAnalysis.trends[1].change}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '16px',
                      textAlign: 'center',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: 'white' }}>
                        {aiAnalysis.trends[2].value}
                      </div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                        {aiAnalysis.trends[2].name}
                      </div>
                      <div style={{
                        fontSize: '10px',
                        color: aiAnalysis.trends[2].trend === 'up' ? '#4caf50' : '#f44336',
                        fontWeight: '600'
                      }}>
                        {aiAnalysis.trends[2].change}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Randevu Detayları Modal */}
      {showAppointmentDetails && selectedAppointment && selectedAppointment?.type && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content" style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '20px',
              overflow: 'hidden'
            }}>
              <div className="modal-header" style={{
                background: 'rgba(255,255,255,0.1)',
                borderBottom: '1px solid rgba(255,255,255,0.2)',
                color: 'white'
              }}>
                <h5 className="modal-title" style={{ fontWeight: '700' }}>
                  <Calendar size={24} className="me-2" />
                  Randevu Detayları
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowAppointmentDetails(false)}
                ></button>
              </div>
              <div className="modal-body" style={{ padding: '24px' }}>
                {/* Randevu Özeti */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                        <Calendar size={20} className="me-2" />
                        Randevu Bilgileri
                      </h6>
                      <div className="mb-3">
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                          Tarih
                        </div>
                        <div style={{ fontSize: '16px', fontWeight: '600', color: 'white' }}>
                          {new Date(selectedAppointment?.date).toLocaleDateString('tr-TR', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric',
                            weekday: 'long'
                          })}
                        </div>
                      </div>
                      <div className="mb-3">
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                          Saat
                        </div>
                        <div style={{ fontSize: '16px', fontWeight: '600', color: 'white' }}>
                          {selectedAppointment?.time} ({selectedAppointment?.duration} dakika)
                        </div>
                      </div>
                      <div className="mb-3">
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                          Randevu Tipi
                        </div>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          <div style={{
                            background: `linear-gradient(135deg, ${getTypeGradient(selectedAppointment?.type)})`,
                            padding: '6px',
                            borderRadius: '8px',
                            color: 'white'
                          }}>
                            {(() => {
                              const typeInfo = appointmentTypes.find(t => t.value === selectedAppointment?.type);
                              const IconComponent = typeInfo?.icon || Calendar;
                              return <IconComponent size={16} />;
                            })()}
                          </div>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>
                            {getTypeLabel(selectedAppointment?.type)}
                          </span>
                        </div>
                      </div>
                      <div className="mb-3">
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                          Durum
                        </div>
                        <span style={{
                          background: getStatusBackground(selectedAppointment?.status),
                          color: getStatusColor(selectedAppointment?.status),
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: '600',
                          textTransform: 'uppercase'
                        }}>
                          {getStatusLabel(selectedAppointment?.status)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                        <User size={20} className="me-2" />
                        Doktor ve Lokasyon
                      </h6>
                      <div className="mb-3">
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                          Doktor
                        </div>
                        <div style={{ fontSize: '16px', fontWeight: '600', color: 'white' }}>
                          {selectedAppointment?.doctor}
                        </div>
                      </div>
                      <div className="mb-3">
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                          Bölüm
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>
                          {selectedAppointment?.department}
                        </div>
                      </div>
                      {selectedAppointment?.location && (
                        <div className="mb-3">
                          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                            Lokasyon
                          </div>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>
                            {selectedAppointment?.location}
                          </div>
                        </div>
                      )}
                      {selectedAppointment?.contactPhone && (
                        <div className="mb-3">
                          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                            İletişim
                          </div>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>
                            {selectedAppointment?.contactPhone}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Öncelik ve Ek Bilgiler */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                        <AlertCircle size={20} className="me-2" />
                        Öncelik ve Durum
                      </h6>
                      <div className="mb-3">
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                          Öncelik Seviyesi
                        </div>
                        <span style={{
                          background: selectedAppointment?.priority === 'urgent' ? 'rgba(244, 67, 54, 0.3)' : 
                                     selectedAppointment?.priority === 'high' ? 'rgba(255, 193, 7, 0.3)' :
                                     selectedAppointment?.priority === 'normal' ? 'rgba(33, 150, 243, 0.3)' : 'rgba(76, 175, 80, 0.3)',
                          color: selectedAppointment?.priority === 'urgent' ? '#f44336' : 
                                 selectedAppointment?.priority === 'high' ? '#ff9800' :
                                 selectedAppointment?.priority === 'normal' ? '#2196f3' : '#4caf50',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: '600',
                          textTransform: 'uppercase'
                        }}>
                          {priorityOptions.find(p => p.value === selectedAppointment?.priority)?.label || 'Normal'}
                        </span>
                      </div>
                      {selectedAppointment?.followUpRequired !== undefined && (
                        <div className="mb-3">
                          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                            Takip Gerekli
                          </div>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>
                            {selectedAppointment?.followUpRequired ? 'Evet' : 'Hayır'}
                          </div>
                        </div>
                      )}
                      {selectedAppointment?.createdAt && (
                        <div className="mb-3">
                          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>
                            Oluşturulma Tarihi
                          </div>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>
                            {new Date(selectedAppointment?.createdAt).toLocaleDateString('tr-TR')}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div style={{
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                      <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                        <FileText size={20} className="me-2" />
                        Notlar ve Açıklamalar
                      </h6>
                      {selectedAppointment?.notes ? (
                        <div style={{
                          background: 'rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          padding: '12px',
                          border: '1px solid rgba(255,255,255,0.2)'
                        }}>
                          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.9)', margin: '0', lineHeight: '1.5' }}>
                            {selectedAppointment?.notes}
                          </p>
                        </div>
                      ) : (
                        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', margin: '0', fontStyle: 'italic' }}>
                          Not bulunmuyor
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Semptomlar ve Tanı */}
                {(selectedAppointment?.symptoms || selectedAppointment?.diagnosis) && (
                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      {selectedAppointment?.symptoms && (
                        <div style={{
                          background: 'rgba(255,255,255,0.1)',
                          backdropFilter: 'blur(10px)',
                          borderRadius: '12px',
                          padding: '20px',
                          border: '1px solid rgba(255,255,255,0.2)'
                        }}>
                          <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                            <Activity size={20} className="me-2" />
                            Semptomlar
                          </h6>
                          <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '8px'
                          }}>
                            {selectedAppointment?.symptoms.map((symptom, idx) => (
                              <span key={idx} style={{
                                background: 'rgba(255,255,255,0.2)',
                                color: 'white',
                                padding: '6px 12px',
                                borderRadius: '20px',
                                fontSize: '12px',
                                fontWeight: '500'
                              }}>
                                {symptom}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="col-md-6">
                      {selectedAppointment?.diagnosis && (
                        <div style={{
                          background: 'rgba(255,255,255,0.1)',
                          backdropFilter: 'blur(10px)',
                          borderRadius: '12px',
                          padding: '20px',
                          border: '1px solid rgba(255,255,255,0.2)'
                        }}>
                          <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                            <Stethoscope size={20} className="me-2" />
                            Tanı
                          </h6>
                          <div style={{
                            background: 'rgba(255,255,255,0.1)',
                            borderRadius: '8px',
                            padding: '12px',
                            border: '1px solid rgba(255,255,255,0.2)'
                          }}>
                            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.9)', margin: '0', lineHeight: '1.5' }}>
                              {selectedAppointment?.diagnosis}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Özel Talimatlar */}
                {selectedAppointment?.preOpInstructions && (
                  <div className="row g-3 mb-4">
                    <div className="col-12">
                      <div style={{
                        background: 'rgba(255, 193, 7, 0.2)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '12px',
                        padding: '20px',
                        border: '1px solid rgba(255, 193, 7, 0.3)'
                      }}>
                        <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                          <AlertCircle size={20} className="me-2" />
                          Özel Talimatlar
                        </h6>
                        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.9)', margin: '0', lineHeight: '1.5' }}>
                          {selectedAppointment?.preOpInstructions}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* İptal Nedeni */}
                {selectedAppointment?.cancelReason && (
                  <div className="row g-3 mb-4">
                    <div className="col-12">
                      <div style={{
                        background: 'rgba(244, 67, 54, 0.2)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '12px',
                        padding: '20px',
                        border: '1px solid rgba(244, 67, 54, 0.3)'
                      }}>
                        <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                          <XCircle size={20} className="me-2" />
                          İptal Nedeni
                        </h6>
                        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.9)', margin: '0', lineHeight: '1.5' }}>
                          {selectedAppointment?.cancelReason}
                        </p>
                        {selectedAppointment?.cancelledAt && (
                          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '8px' }}>
                            İptal Tarihi: {new Date(selectedAppointment?.cancelledAt).toLocaleDateString('tr-TR')}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Tamamlanma Bilgisi */}
                {selectedAppointment?.completedAt && (
                  <div className="row g-3 mb-4">
                    <div className="col-12">
                      <div style={{
                        background: 'rgba(76, 175, 80, 0.2)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '12px',
                        padding: '20px',
                        border: '1px solid rgba(76, 175, 80, 0.3)'
                      }}>
                        <h6 style={{ color: 'white', marginBottom: '16px', fontWeight: '600' }}>
                          <CheckCircle size={20} className="me-2" />
                          Tamamlanma Bilgisi
                        </h6>
                        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.9)', margin: '0', lineHeight: '1.5' }}>
                          Randevu {new Date(selectedAppointment?.completedAt).toLocaleDateString('tr-TR')} tarihinde başarıyla tamamlanmıştır.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="modal-footer" style={{
                background: 'rgba(255,255,255,0.1)',
                borderTop: '1px solid rgba(255,255,255,0.2)',
                padding: '16px 24px'
              }}>
                <button
                  type="button"
                  className="btn w-100"
                  onClick={() => setShowAppointmentDetails(false)}
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    borderRadius: '12px',
                    padding: '12px 24px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255,255,255,0.2)';
                  }}
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modern Randevu Ekleme/Düzenleme Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content" style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '20px',
              overflow: 'hidden'
            }}>
              <div className="modal-header" style={{
                background: 'rgba(255,255,255,0.1)',
                borderBottom: '1px solid rgba(255,255,255,0.2)',
                color: 'white'
              }}>
                <h5 className="modal-title" style={{ fontWeight: '700' }}>
                  <Calendar size={24} className="me-2" />
                  {editingAppointment ? 'Randevu Düzenle' : 'Yeni Randevu Ekle'}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => {
                    setShowModal(false);
                    setEditingAppointment(null);
                    setFormData({
                      date: '',
                      time: '',
                      type: 'consultation',
                      doctor: '',
                      notes: '',
                      status: 'scheduled',
                      department: '',
                      priority: 'normal',
                      duration: '30',
                      location: '',
                      contactPhone: ''
                    });
                  }}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body" style={{ padding: '24px' }}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label" style={{ 
                          color: 'white', 
                          fontWeight: '600',
                          marginBottom: '8px'
                        }}>
                          <Calendar size={16} className="me-2" />
                          Tarih
                        </label>
                        <input
                          type="date"
                          className="form-control"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                          required
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)'
                          }}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label" style={{ 
                          color: 'white', 
                          fontWeight: '600',
                          marginBottom: '8px'
                        }}>
                          <Clock size={16} className="me-2" />
                          Saat
                        </label>
                        <input
                          type="time"
                          className="form-control"
                          value={formData.time}
                          onChange={(e) => setFormData({...formData, time: e.target.value})}
                          required
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)'
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label" style={{ 
                          color: 'white', 
                          fontWeight: '600',
                          marginBottom: '8px'
                        }}>
                          <Stethoscope size={16} className="me-2" />
                          Randevu Tipi
                        </label>
                        <select
                          className="form-select"
                          value={formData.type}
                          onChange={(e) => setFormData({...formData, type: e.target.value})}
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)'
                          }}
                        >
                          {appointmentTypes.map(type => (
                            <option key={type.value} value={type.value} style={{ color: '#333' }}>
                              {type.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label" style={{ 
                          color: 'white', 
                          fontWeight: '600',
                          marginBottom: '8px'
                        }}>
                          <Activity size={16} className="me-2" />
                          Durum
                        </label>
                        <select
                          className="form-select"
                          value={formData.status}
                          onChange={(e) => setFormData({...formData, status: e.target.value})}
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)'
                          }}
                        >
                          {statusOptions.map(status => (
                            <option key={status.value} value={status.value} style={{ color: '#333' }}>
                              {status.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label" style={{ 
                          color: 'white', 
                          fontWeight: '600',
                          marginBottom: '8px'
                        }}>
                          <User size={16} className="me-2" />
                          Doktor
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={formData.doctor}
                          onChange={(e) => setFormData({...formData, doctor: e.target.value})}
                          placeholder="Doktor adı"
                          required
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)'
                          }}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label" style={{ 
                          color: 'white', 
                          fontWeight: '600',
                          marginBottom: '8px'
                        }}>
                          <MapPin size={16} className="me-2" />
                          Bölüm
                        </label>
                        <select
                          className="form-select"
                          value={formData.department}
                          onChange={(e) => setFormData({...formData, department: e.target.value})}
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)'
                          }}
                        >
                          <option value="" style={{ color: '#333' }}>Bölüm seçin</option>
                          {departments.map(dept => (
                            <option key={dept} value={dept} style={{ color: '#333' }}>
                              {dept}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label" style={{ 
                          color: 'white', 
                          fontWeight: '600',
                          marginBottom: '8px'
                        }}>
                          <AlertCircle size={16} className="me-2" />
                          Öncelik
                        </label>
                        <select
                          className="form-select"
                          value={formData.priority}
                          onChange={(e) => setFormData({...formData, priority: e.target.value})}
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)'
                          }}
                        >
                          {priorityOptions.map(priority => (
                            <option key={priority.value} value={priority.value} style={{ color: '#333' }}>
                              {priority.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label" style={{ 
                          color: 'white', 
                          fontWeight: '600',
                          marginBottom: '8px'
                        }}>
                          <Timer size={16} className="me-2" />
                          Süre (dakika)
                        </label>
                        <input
                          type="number"
                          className="form-control"
                          value={formData.duration}
                          onChange={(e) => setFormData({...formData, duration: e.target.value})}
                          min="15"
                          max="180"
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)'
                          }}
                        />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label" style={{ 
                          color: 'white', 
                          fontWeight: '600',
                          marginBottom: '8px'
                        }}>
                          <MapPin size={16} className="me-2" />
                          Lokasyon
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={formData.location}
                          onChange={(e) => setFormData({...formData, location: e.target.value})}
                          placeholder="Poliklinik, Ameliyathane vb."
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            color: 'white',
                            borderRadius: '12px',
                            backdropFilter: 'blur(10px)'
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label" style={{ 
                      color: 'white', 
                      fontWeight: '600',
                      marginBottom: '8px'
                    }}>
                      <Phone size={16} className="me-2" />
                      İletişim Telefonu
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      value={formData.contactPhone}
                      onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                      placeholder="0532 123 45 67"
                      style={{
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        color: 'white',
                        borderRadius: '12px',
                        backdropFilter: 'blur(10px)'
                      }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label" style={{ 
                      color: 'white', 
                      fontWeight: '600',
                      marginBottom: '8px'
                    }}>
                      <FileText size={16} className="me-2" />
                      Notlar
                    </label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      placeholder="Randevu notları, özel talimatlar..."
                      style={{
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        color: 'white',
                        borderRadius: '12px',
                        backdropFilter: 'blur(10px)'
                      }}
                    />
                  </div>
                </div>
                <div className="modal-footer" style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderTop: '1px solid rgba(255,255,255,0.2)',
                  padding: '16px 24px'
                }}>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      setShowModal(false);
                      setEditingAppointment(null);
                    }}
                    style={{
                      background: 'rgba(255,255,255,0.2)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      color: 'white',
                      borderRadius: '12px',
                      padding: '10px 20px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(255,255,255,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(255,255,255,0.2)';
                    }}
                  >
                    İptal
                  </button>
                  <button 
                    type="submit" 
                    className="btn"
                    style={{
                      background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                      border: 'none',
                      color: 'white',
                      borderRadius: '12px',
                      padding: '10px 24px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 15px rgba(255,107,107,0.3)'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 6px 20px rgba(255,107,107,0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(255,107,107,0.3)';
                    }}
                  >
                    {editingAppointment ? 'Güncelle' : 'Kaydet'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentScheduling;
