import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { User, Save, X } from 'lucide-react';

const DoctorModal = ({ isOpen, onClose, doctor, onSave, mode = 'view' }) => {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    surname: '',
    specialty: '',
    email: '',
    phone: '',
    hospital: '',
    experience: '',
    education: '',
    languages: [],
    certifications: []
  });
  const [newLanguage, setNewLanguage] = useState('');
  const [newCertification, setNewCertification] = useState('');

  useEffect(() => {
    if (doctor) {
      setFormData({
        id: doctor.id || '',
        name: doctor.name || '',
        surname: doctor.surname || '',
        specialty: doctor.specialty || '',
        email: doctor.email || '',
        phone: doctor.phone || '',
        hospital: doctor.hospital || '',
        experience: doctor.experience || '',
        education: doctor.education || '',
        languages: doctor.languages || [],
        certifications: doctor.certifications || []
      });
    } else {
      setFormData({
        id: '',
        name: '',
        surname: '',
        specialty: '',
        email: '',
        phone: '',
        hospital: '',
        experience: '',
        education: '',
        languages: [],
        certifications: []
      });
    }
  }, [doctor]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddLanguage = () => {
    if (newLanguage.trim()) {
      setFormData(prev => ({
        ...prev,
        languages: [...prev.languages, newLanguage.trim()]
      }));
      setNewLanguage('');
    }
  };

  const handleRemoveLanguage = (index) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index)
    }));
  };

  const handleAddCertification = () => {
    if (newCertification.trim()) {
      setFormData(prev => ({
        ...prev,
        certifications: [...prev.certifications, newCertification.trim()]
      }));
      setNewCertification('');
    }
  };

  const handleRemoveCertification = (index) => {
    setFormData(prev => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    if (!formData.name || !formData.surname || !formData.specialty) {
      alert('Lütfen zorunlu alanları doldurun (Ad, Soyad, Uzmanlık)');
      return;
    }

    const doctorData = {
      ...formData,
      experience: parseInt(formData.experience) || 0,
      id: formData.id || `D${Date.now()}`
    };
    
    onSave(doctorData);
  };

  return (
    <Modal show={isOpen} onHide={onClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          <User size={20} style={{ marginRight: '8px' }} />
          {mode === 'edit' ? 'Doktor Düzenle' : mode === 'add' ? 'Yeni Doktor Ekle' : 'Doktor Detayları'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Ad *</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  readOnly={mode === 'view'}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Soyad *</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.surname}
                  onChange={(e) => handleInputChange('surname', e.target.value)}
                  readOnly={mode === 'view'}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Uzmanlık *</Form.Label>
                <Form.Select
                  value={formData.specialty}
                  onChange={(e) => handleInputChange('specialty', e.target.value)}
                  disabled={mode === 'view'}
                  required
                >
                  <option value="">Seçiniz</option>
                  <option value="Kardiyoloji">Kardiyoloji</option>
                  <option value="Nöroloji">Nöroloji</option>
                  <option value="Dahiliye">Dahiliye</option>
                  <option value="Endokrinoloji">Endokrinoloji</option>
                  <option value="Göğüs Hastalıkları">Göğüs Hastalıkları</option>
                  <option value="Üroloji">Üroloji</option>
                  <option value="Jinekoloji">Jinekoloji</option>
                  <option value="Ortopedi">Ortopedi</option>
                  <option value="Göz Hastalıkları">Göz Hastalıkları</option>
                  <option value="Kulak Burun Boğaz">Kulak Burun Boğaz</option>
                  <option value="Dermatoloji">Dermatoloji</option>
                  <option value="Psikiyatri">Psikiyatri</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Deneyim (Yıl)</Form.Label>
                <Form.Control
                  type="number"
                  value={formData.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  readOnly={mode === 'view'}
                  min="0"
                  max="50"
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>E-posta</Form.Label>
                <Form.Control
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  readOnly={mode === 'view'}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Telefon</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  readOnly={mode === 'view'}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={12}>
              <Form.Group className="mb-3">
                <Form.Label>Hastane</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.hospital}
                  onChange={(e) => handleInputChange('hospital', e.target.value)}
                  readOnly={mode === 'view'}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={12}>
              <Form.Group className="mb-3">
                <Form.Label>Eğitim</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={formData.education}
                  onChange={(e) => handleInputChange('education', e.target.value)}
                  readOnly={mode === 'view'}
                  placeholder="Üniversite, uzmanlık eğitimi vb."
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Diller */}
          <Form.Group className="mb-3">
            <Form.Label>Konuştuğu Diller</Form.Label>
            {mode !== 'view' && (
              <div className="d-flex gap-2 mb-2">
                <Form.Control
                  type="text"
                  value={newLanguage}
                  onChange={(e) => setNewLanguage(e.target.value)}
                  placeholder="Dil adı girin"
                />
                <Button variant="outline-primary" onClick={handleAddLanguage}>
                  Ekle
                </Button>
              </div>
            )}
            <div className="d-flex flex-wrap gap-1">
              {formData.languages.map((language, index) => (
                <span key={index} className="badge bg-info d-flex align-items-center gap-1">
                  {language}
                  {mode !== 'view' && (
                    <button
                      type="button"
                      className="btn-close btn-close-white"
                      style={{ fontSize: '0.7em' }}
                      onClick={() => handleRemoveLanguage(index)}
                    />
                  )}
                </span>
              ))}
            </div>
          </Form.Group>

          {/* Sertifikalar */}
          <Form.Group className="mb-3">
            <Form.Label>Sertifikalar</Form.Label>
            {mode !== 'view' && (
              <div className="d-flex gap-2 mb-2">
                <Form.Control
                  type="text"
                  value={newCertification}
                  onChange={(e) => setNewCertification(e.target.value)}
                  placeholder="Sertifika adı girin"
                />
                <Button variant="outline-primary" onClick={handleAddCertification}>
                  Ekle
                </Button>
              </div>
            )}
            <div className="d-flex flex-wrap gap-1">
              {formData.certifications.map((certification, index) => (
                <span key={index} className="badge bg-success d-flex align-items-center gap-1">
                  {certification}
                  {mode !== 'view' && (
                    <button
                      type="button"
                      className="btn-close btn-close-white"
                      style={{ fontSize: '0.7em' }}
                      onClick={() => handleRemoveCertification(index)}
                    />
                  )}
                </span>
              ))}
            </div>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          <X size={16} style={{ marginRight: '5px' }} />
          {mode === 'view' ? 'Kapat' : 'İptal'}
        </Button>
        {mode !== 'view' && (
          <Button variant="primary" onClick={handleSave}>
            <Save size={16} style={{ marginRight: '5px' }} />
            {mode === 'edit' ? 'Güncelle' : 'Ekle'}
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default DoctorModal;

