import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { User, Save, X } from 'lucide-react';

const PatientEditModal = ({ show, onHide, patient, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    age: '',
    gender: '',
    tcNo: '',
    phone: '',
    address: '',
    chronicDiseases: [],
    allergies: []
  });
  const [newDisease, setNewDisease] = useState('');
  const [newAllergy, setNewAllergy] = useState('');

  useEffect(() => {
    if (patient) {
      setFormData({
        name: patient.name || '',
        surname: patient.surname || '',
        age: patient.age || '',
        gender: patient.gender || '',
        tcNo: patient.tcNo || '',
        phone: patient.phone || '',
        address: patient.address || '',
        chronicDiseases: patient.chronicDiseases || [],
        allergies: patient.allergies || []
      });
    }
  }, [patient]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddDisease = () => {
    if (newDisease.trim()) {
      setFormData(prev => ({
        ...prev,
        chronicDiseases: [...prev.chronicDiseases, newDisease.trim()]
      }));
      setNewDisease('');
    }
  };

  const handleRemoveDisease = (index) => {
    setFormData(prev => ({
      ...prev,
      chronicDiseases: prev.chronicDiseases.filter((_, i) => i !== index)
    }));
  };

  const handleAddAllergy = () => {
    if (newAllergy.trim()) {
      setFormData(prev => ({
        ...prev,
        allergies: [...prev.allergies, newAllergy.trim()]
      }));
      setNewAllergy('');
    }
  };

  const handleRemoveAllergy = (index) => {
    setFormData(prev => ({
      ...prev,
      allergies: prev.allergies.filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    const updatedPatient = {
      ...patient,
      ...formData,
      age: parseInt(formData.age) || 0
    };
    onSave(updatedPatient);
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          <User size={20} style={{ marginRight: '8px' }} />
          Hasta Bilgilerini Düzenle
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Ad</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Soyad</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.surname}
                  onChange={(e) => handleInputChange('surname', e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Yaş</Form.Label>
                <Form.Control
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Cinsiyet</Form.Label>
                <Form.Select
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                >
                  <option value="">Seçiniz</option>
                  <option value="Erkek">Erkek</option>
                  <option value="Kadın">Kadın</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>TC No</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.tcNo}
                  onChange={(e) => handleInputChange('tcNo', e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Telefon</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Adres</Form.Label>
                <Form.Control
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Kronik Hastalıklar */}
          <Form.Group className="mb-3">
            <Form.Label>Kronik Hastalıklar</Form.Label>
            <div className="d-flex gap-2 mb-2">
              <Form.Control
                type="text"
                value={newDisease}
                onChange={(e) => setNewDisease(e.target.value)}
                placeholder="Hastalık adı girin"
              />
              <Button variant="outline-primary" onClick={handleAddDisease}>
                Ekle
              </Button>
            </div>
            <div className="d-flex flex-wrap gap-1">
              {formData.chronicDiseases.map((disease, index) => (
                <span key={index} className="badge bg-info d-flex align-items-center gap-1">
                  {disease}
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    style={{ fontSize: '0.7em' }}
                    onClick={() => handleRemoveDisease(index)}
                  />
                </span>
              ))}
            </div>
          </Form.Group>

          {/* Alerjiler */}
          <Form.Group className="mb-3">
            <Form.Label>Alerjiler</Form.Label>
            <div className="d-flex gap-2 mb-2">
              <Form.Control
                type="text"
                value={newAllergy}
                onChange={(e) => setNewAllergy(e.target.value)}
                placeholder="Alerji adı girin"
              />
              <Button variant="outline-primary" onClick={handleAddAllergy}>
                Ekle
              </Button>
            </div>
            <div className="d-flex flex-wrap gap-1">
              {formData.allergies.map((allergy, index) => (
                <span key={index} className="badge bg-danger d-flex align-items-center gap-1">
                  {allergy}
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    style={{ fontSize: '0.7em' }}
                    onClick={() => handleRemoveAllergy(index)}
                  />
                </span>
              ))}
            </div>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          <X size={16} style={{ marginRight: '5px' }} />
          İptal
        </Button>
        <Button variant="primary" onClick={handleSave}>
          <Save size={16} style={{ marginRight: '5px' }} />
          Kaydet
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default PatientEditModal;






