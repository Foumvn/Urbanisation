'use client';

import { useState } from 'react';
import {
  Save, FileText, ChevronDown, User, MapPin, Building, Calendar, Phone, Mail,
  Home, Car, TreePine, Shield, Upload, Download, ChevronLeft, ChevronRight,
  CheckCircle, AlertCircle, Clock
} from 'lucide-react';
import { MockDataService } from '@/lib/mockService';
import CerfaSurfacesTable from './cerfa-surfaces-table-simple';

interface CerfaFormProps {
  parcel: any;
}

interface FormData {
  // Page 1: Récépissé de dépôt
  receiptDate: string;
  receiptNumber: string;
  receiptCommune: string;
  receiptYear: string;
  receiptDossierNumber: string;

  // Page 2: Identité du déclarant
  requestorType: 'particulier' | 'personne_morale';
  requestorLastName: string;
  requestorFirstName: string;
  requestorBirthDate: string;
  requestorBirthPlace: string;
  requestorBirthDepartment: string;
  requestorBirthCountry: string;

  // Personne morale
  companyDenomination: string;
  companyReason: string;
  companySiret: string;
  companyLegalForm: string;
  companyRepresentativeLastName: string;
  companyRepresentativeFirstName: string;

  // Coordonnées du déclarant
  requestorAddressNumber: string;
  requestorAddressStreet: string;
  requestorAddressPlace: string;
  requestorAddressLocality: string;
  requestorAddressPostalCode: string;
  requestorAddressBP: string;
  requestorAddressCedex: string;
  requestorAddressCountry: string;
  requestorPhone: string;
  requestorPhoneInternational: string;
  requestorEmail: string;
  requestorEmailConsent: boolean;

  // Page 3: Informations sur le terrain
  plotAddressNumber: string;
  plotAddressStreet: string;
  plotAddressPlace: string;
  plotAddressLocality: string;
  plotAddressPostalCode: string;
  plotReferences: Array<{
    prefix: string;
    section: string;
    number: string;
    surface: string;
  }>;
  plotTotalSurface: string;

  // Situation juridique du terrain
  hasUrbanismCertificate: boolean;
  hasLotissement: boolean;
  hasZAC: boolean;
  hasRemembrement: boolean;
  hasPUP: boolean;
  hasUrbanismCertificateDate: string;
  hasLotissementDate: string;
  hasZACDate: string;
  hasRemembrementDate: string;
  hasPUPDate: string;

  // Page 4: Nature des travaux
  workNature: 'nouvelle_construction' | 'travaux_existant' | 'cloture' | 'autre';
  workDescription: string;
  workHasAgrivoltaic: boolean;
  workElectricPower: string;
  workSolarPower: string;
  workSolarDestination: string;

  // Informations complémentaires
  workType: string[];
  workNumberOfHousings: string;
  workNumberOfIndividualHousings: string;
  workNumberOfCollectiveHousings: string;
  workHousingOccupation: 'occupation' | 'vente' | 'location';
  workIsPrincipalResidence: boolean;
  workIsSecondaryResidence: boolean;
  workNumberOfLevels: string;
  workNumberOfBasementLevels: string;
  workHasPublicServiceDestination: boolean;
  workPublicServiceType: string;

  // Emprise au sol
  workEmpriseBefore: string;
  workEmpriseCreated: string;
  workEmpriseRemoved: string;

  // Page 5: Tableau des surfaces
  surfaces: {
    existing: string;
    created: string;
    createdByChange: string;
    removed: string;
    removedByChange: string;
    total: string;
  };

  // Sous-destinations détaillées
  agriculturalExploitation: string;
  forestExploitation: string;
  housingHabitation: string;
  housingHosting: string;
  commerceArtisanat: string;
  commerceRestauration: string;
  commerceGros: string;
  serviceClient: string;
  cinema: string;
  hotel: string;
  tourismHosting: string;
  publicAdmin: string;
  publicTechnical: string;
  publicEducation: string;
  publicHealth: string;
  publicSocial: string;
  publicCulture: string;
  publicSport: string;
  publicWorship: string;
  publicOther: string;
  industry: string;
  warehouse: string;
  office: string;
  congress: string;
  kitchen: string;

  // Page 6: Stationnement
  parkingBefore: string;
  parkingAfter: string;
  parkingExternal1Address: string;
  parkingExternal1Number: string;
  parkingExternal1Places: string;
  parkingExternal1Surface: string;
  parkingExternal1LieuDit: string;
  parkingExternal1Localite: string;
  parkingExternal1CodePostal: string;
  parkingExternal2Address: string;
  parkingExternal2Number: string;
  parkingExternal2Places: string;
  parkingExternal2Surface: string;
  parkingExternal2LieuDit: string;
  parkingExternal2Localite: string;
  parkingExternal2CodePostal: string;
  parkingTotalSurface: string;
  parkingBuitSurface: string;
  parkingCommercialSurface: string;

  // Page 7: Informations législatives
  hasWaterLaw: boolean;
  hasEnvironmentalAuthorization: boolean;
  hasDerogationSpecies: boolean;
  hasClassifiedInstallation: boolean;
  hasABFApproval: boolean;
  hasOtherAuthorization: boolean;
  hasOtherAuthorizationType: string;
  hasHeatNetworkObligation: boolean;
  hasSocialHousing: boolean;

  // Périmètres de protection
  hasSPR: boolean;
  hasHistoricMonument: boolean;
  hasClassedSite: boolean;
  hasInscribedSite: boolean;
  hasNatureReserve: boolean;
  hasHeritageSite: boolean;
  hasHistoricMonumentAbords: boolean;
  hasProtectedSite: boolean;

  // Page 8: Participation pour voirie et réseaux
  hasPVR: boolean;
  pvrParticularLastName: string;
  pvrParticularFirstName: string;
  pvrCompanyDenomination: string;
  pvrCompanyReason: string;
  pvrCompanySiret: string;
  pvrCompanyRepresentativeLastName: string;
  pvrCompanyRepresentativeFirstName: string;
  pvrCompanyType: string;
  pvrAddressNumber: string;
  pvrAddressStreet: string;
  pvrAddressPlace: string;
  pvrAddressLocality: string;
  pvrAddressPostalCode: string;
  pvrAddressBP: string;
  pvrAddressCedex: string;
  pvrAddressCountry: string;
  pvrAddressEmail: string;
  pvrTerritorialDivision: string;

  // Page 9: Engagement du déclarant
  declarationQuality: boolean;
  declarationAccuracy: boolean;
  declarationKnowledge: boolean;
  declarationFiscalObligation: boolean;
  declarationDate: string;
  declarantLastName: string;
  declarantFirstName: string;
  declarantSignature: string; // Base64 encoded signature image

  // Page 10: Entreprise et architecte
  contractorCompanyName: string;
  contractorAddressNumber: string;
  contractorAddressStreet: string;
  contractorAddressPlace: string;
  contractorAddressLocality: string;
  contractorAddressPostalCode: string;
  contractorSiret: string;
  contractorPhone: string;

  architectName: string;
  architectAddressNumber: string;
  architectAddressStreet: string;
  architectAddressPlace: string;
  architectAddressLocality: string;
  architectAddressPostalCode: string;
  architectSiret: string;
  architectPhone: string;

  // Page 11: Données personnelles
  dataProcessingConsent: boolean;
  dataProcessingDate: string;
}

interface FormSection {
  id: string;
  title: string;
  expanded: boolean;
}

export default function CerfaForm({ parcel }: CerfaFormProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(11);

  // Initialisation côté client uniquement pour éviter les problèmes d'hydratation
  const getInitialFormData = (): FormData => ({
    // Page 1: Récépissé de dépôt
    receiptDate: '',
    receiptNumber: '',
    receiptCommune: parcel.city,
    receiptYear: new Date().getFullYear().toString(),
    receiptDossierNumber: '',

    // Page 2: Identité du déclarant
    requestorType: 'particulier',
    requestorLastName: '',
    requestorFirstName: '',
    requestorBirthDate: '',
    requestorBirthPlace: '',
    requestorBirthDepartment: '',
    requestorBirthCountry: 'France',

    // Personne morale
    companyDenomination: '',
    companyReason: '',
    companySiret: '',
    companyLegalForm: '',
    companyRepresentativeLastName: '',
    companyRepresentativeFirstName: '',

    // Coordonnées du déclarant
    requestorAddressNumber: '',
    requestorAddressStreet: '',
    requestorAddressPlace: '',
    requestorAddressLocality: '',
    requestorAddressPostalCode: '',
    requestorAddressBP: '',
    requestorAddressCedex: '',
    requestorAddressCountry: 'France',
    requestorPhone: '',
    requestorPhoneInternational: '',
    requestorEmail: '',
    requestorEmailConsent: false,

    // Page 3: Informations sur le terrain
    plotAddressNumber: '',
    plotAddressStreet: '',
    plotAddressPlace: '',
    plotAddressLocality: '',
    plotAddressPostalCode: '',
    plotReferences: [],
    plotTotalSurface: '',

    // Situation juridique du terrain
    hasUrbanismCertificate: false,
    hasLotissement: false,
    hasZAC: false,
    hasRemembrement: false,
    hasPUP: false,
    hasUrbanismCertificateDate: '',
    hasLotissementDate: '',
    hasZACDate: '',
    hasRemembrementDate: '',
    hasPUPDate: '',

    // Page 4: Nature des travaux
    workNature: 'nouvelle_construction',
    workDescription: '',
    workHasAgrivoltaic: false,
    workElectricPower: '',
    workSolarPower: '',
    workSolarDestination: '',

    // Informations complémentaires
    workType: [],
    workNumberOfHousings: '',
    workNumberOfIndividualHousings: '',
    workNumberOfCollectiveHousings: '',
    workHousingOccupation: 'occupation',
    workIsPrincipalResidence: false,
    workIsSecondaryResidence: false,
    workNumberOfLevels: '',
    workNumberOfBasementLevels: '',
    workHasPublicServiceDestination: false,
    workPublicServiceType: '',

    // Emprise au sol
    workEmpriseBefore: '',
    workEmpriseCreated: '',
    workEmpriseRemoved: '',

    // Page 5: Tableau des surfaces
    surfaces: {
      existing: '',
      created: '',
      createdByChange: '',
      removed: '',
      removedByChange: '',
      total: '',
    },

    // Sous-destinations détaillées
    agriculturalExploitation: '',
    forestExploitation: '',
    housingHabitation: '',
    housingHosting: '',
    commerceArtisanat: '',
    commerceRestauration: '',
    commerceGros: '',
    serviceClient: '',
    cinema: '',
    hotel: '',
    tourismHosting: '',
    publicAdmin: '',
    publicTechnical: '',
    publicEducation: '',
    publicHealth: '',
    publicSocial: '',
    publicCulture: '',
    publicSport: '',
    publicWorship: '',
    publicOther: '',
    industry: '',
    warehouse: '',
    office: '',
    congress: '',
    kitchen: '',

    // Page 6: Stationnement
    parkingBefore: '',
    parkingAfter: '',
    parkingExternal1Address: '',
    parkingExternal1Number: '',
    parkingExternal1Places: '',
    parkingExternal1Surface: '',
    parkingExternal2Address: '',
    parkingExternal2Number: '',
    parkingExternal2Places: '',
    parkingExternal2Surface: '',
    parkingTotalSurface: '',
    parkingBuitSurface: '',
    parkingCommercialSurface: '',

    // Page 7: Informations législatives
    hasWaterLaw: false,
    hasEnvironmentalAuthorization: false,
    hasDerogationSpecies: false,
    hasClassifiedInstallation: false,
    hasABFApproval: false,
    hasOtherAuthorization: false,
    hasOtherAuthorizationType: '',
    hasHeatNetworkObligation: false,
    hasSocialHousing: false,

    // Périmètres de protection
    hasSPR: false,
    hasHistoricMonument: false,
    hasClassedSite: false,
    hasInscribedSite: false,
    hasNatureReserve: false,
    hasHeritageSite: false,
    hasHistoricMonumentAbords: false,
    hasProtectedSite: false,

    // Page 8: Participation pour voirie et réseaux
    hasPVR: false,
    pvrParticularLastName: '',
    pvrParticularFirstName: '',
    pvrCompanyDenomination: '',
    pvrCompanyReason: '',
    pvrCompanySiret: '',
    pvrCompanyRepresentativeLastName: '',
    pvrCompanyRepresentativeFirstName: '',
    pvrCompanyType: '',
    pvrAddressNumber: '',
    pvrAddressStreet: '',
    pvrAddressPlace: '',
    pvrAddressLocality: '',
    pvrAddressPostalCode: '',
    pvrAddressBP: '',
    pvrAddressCedex: '',
    pvrAddressCountry: 'France',
    pvrAddressEmail: '',
    pvrTerritorialDivision: '',

    // Page 9: Engagement du déclarant
    declarationQuality: false,
    declarationAccuracy: false,
    declarationKnowledge: false,
    declarationFiscalObligation: false,
    declarationDate: '',
    declarantLastName: '',
    declarantFirstName: '',
    declarantSignature: '',

    // Page 10: Entreprise et architecte
    contractorCompanyName: '',
    contractorAddressNumber: '',
    contractorAddressStreet: '',
    contractorAddressPlace: '',
    contractorAddressLocality: '',
    contractorAddressPostalCode: '',
    contractorSiret: '',
    contractorPhone: '',

    architectName: '',
    architectAddressNumber: '',
    architectAddressStreet: '',
    architectAddressPlace: '',
    architectAddressLocality: '',
    architectAddressPostalCode: '',
    architectSiret: '',
    architectPhone: '',

    // Page 11: Données personnelles
    dataProcessingConsent: true,
    dataProcessingDate: new Date().toISOString().split('T')[0],
  });

  const [formData, setFormData] = useState<FormData>(() => {
    // Initialiser côté client uniquement pour éviter l'erreur d'hydratation
    if (typeof window !== 'undefined') {
      const today = new Date();
      return {
        ...getInitialFormData(),
        receiptDate: today.toISOString().split('T')[0],
        declarationDate: today.toISOString().split('T')[0],
        dataProcessingDate: today.toISOString().split('T')[0],
      };
    }
    return getInitialFormData();
  });

  const [sections, setSections] = useState<FormSection[]>([
    { id: 'receipt', title: 'Récépissé de dépôt', expanded: true },
    { id: 'identity', title: 'Identité du déclarant', expanded: false },
    { id: 'terrain', title: 'Informations sur le terrain', expanded: false },
    { id: 'work', title: 'Nature des travaux', expanded: false },
    { id: 'surfaces', title: 'Tableau des surfaces', expanded: false },
    { id: 'parking', title: 'Stationnement', expanded: false },
    { id: 'legislative', title: 'Informations législatives', expanded: false },
    { id: 'participation', title: 'Participation pour voirie et réseaux', expanded: false },
    { id: 'engagement', title: 'Engagement du déclarant', expanded: false },
    { id: 'professionals', title: 'Entreprise et architecte', expanded: false },
    { id: 'personal', title: 'Données personnelles', expanded: false },
  ]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleSection = (sectionId: string) => {
    setSections(sections.map(section =>
      section.id === sectionId
        ? { ...section, expanded: !section.expanded }
        : section
    ));
  };

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSignatureUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Vérifier que le fichier est une image
      if (!file.type.startsWith('image/')) {
        alert('Veuillez sélectionner une image (JPG, PNG, GIF, etc.)');
        return;
      }

      // Limiter la taille du fichier à 2MB
      if (file.size > 2 * 1024 * 1024) {
        alert('La taille de l\'image ne doit pas dépasser 2MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          handleInputChange('declarantSignature', result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChangeNested = (parent: keyof FormData, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [field]: value
      }
    }));
  };

  const validatePage = (pageNumber: number): boolean => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    switch (pageNumber) {
      case 1:
        if (!formData.receiptDate) {
          newErrors.receiptDate = 'Date requise';
          isValid = false;
        }
        break;
      case 2:
        if (!formData.requestorLastName || !formData.requestorFirstName) {
          newErrors.requestorLastName = !formData.requestorLastName ? 'Nom requis' : '';
          newErrors.requestorFirstName = !formData.requestorFirstName ? 'Prénom requis' : '';
          isValid = false;
        }
        break;
      // Ajouter plus de validation au besoin
      default:
        break;
    }

    setErrors(newErrors);
    return isValid;
  };

  const goToNextPage = () => {
    if (validatePage(currentPage)) {
      setCurrentPage(prev => Math.min(prev + 1, totalPages));
    }
  };

  const goToPrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const goToPage = (pageNumber: number) => {
    if (validatePage(currentPage)) {
      setCurrentPage(pageNumber);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simuler la soumission
    alert('Formulaire soumis avec succès!');
    console.log('FormData:', formData);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">Récépissé de dépôt</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Date de dépôt *</label>
                  <input
                    type="date"
                    value={formData.receiptDate}
                    onChange={(e) => handleInputChange('receiptDate', e.target.value)}
                    className="w-full p-2 border rounded"
                  />
                  {errors.receiptDate && <p className="text-red-500 text-sm">{errors.receiptDate}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Numéro de récépissé</label>
                  <input
                    type="text"
                    value={formData.receiptNumber}
                    onChange={(e) => handleInputChange('receiptNumber', e.target.value)}
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Commune</label>
                  <input
                    type="text"
                    value={formData.receiptCommune}
                    onChange={(e) => handleInputChange('receiptCommune', e.target.value)}
                    className="w-full p-2 border rounded"
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Année</label>
                  <input
                    type="text"
                    value={formData.receiptYear}
                    onChange={(e) => handleInputChange('receiptYear', e.target.value)}
                    className="w-full p-2 border rounded"
                    disabled
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Numéro de dossier</label>
                  <input
                    type="text"
                    value={formData.receiptDossierNumber}
                    onChange={(e) => handleInputChange('receiptDossierNumber', e.target.value)}
                    className="w-full p-2 border rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">Identité du déclarant</h3>

              {/* Onglets Particulier / Personne morale */}
              <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => handleInputChange('requestorType', 'particulier')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    formData.requestorType === 'particulier'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  1.1 Vous êtes un particulier
                </button>
                <button
                  type="button"
                  onClick={() => handleInputChange('requestorType', 'personne_morale')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    formData.requestorType === 'personne_morale'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  1.2 Vous êtes une personne morale
                </button>
              </div>

              {/* Formulaire Particulier */}
              {formData.requestorType === 'particulier' && (
                <div className="space-y-4">
                  <div className="text-sm text-gray-600 mb-4">Informations personnelles</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Nom *</label>
                      <input
                        type="text"
                        value={formData.requestorLastName}
                        onChange={(e) => handleInputChange('requestorLastName', e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                      {errors.requestorLastName && <p className="text-red-500 text-sm">{errors.requestorLastName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Prénom *</label>
                      <input
                        type="text"
                        value={formData.requestorFirstName}
                        onChange={(e) => handleInputChange('requestorFirstName', e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                      {errors.requestorFirstName && <p className="text-red-500 text-sm">{errors.requestorFirstName}</p>}
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-2">Date et lieu de naissance</label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-1">
                          <label className="block text-xs text-gray-500 mb-1">Date</label>
                          <input
                            type="date"
                            value={formData.requestorBirthDate}
                            onChange={(e) => handleInputChange('requestorBirthDate', e.target.value)}
                            className="w-full p-2 border rounded"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-xs text-gray-500 mb-1">Lieu</label>
                          <input
                            type="text"
                            value={formData.requestorBirthPlace}
                            onChange={(e) => handleInputChange('requestorBirthPlace', e.target.value)}
                            className="w-full p-2 border rounded"
                            placeholder="Ville"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-1">
                      <label className="block text-sm font-medium mb-2">Commune de naissance</label>
                      <input
                        type="text"
                        value={formData.requestorBirthPlace}
                        onChange={(e) => handleInputChange('requestorBirthPlace', e.target.value)}
                        className="w-full p-2 border rounded"
                        placeholder="Commune"
                      />
                    </div>
                    <div className="md:col-span-1">
                      <label className="block text-sm font-medium mb-2">Département de naissance</label>
                      <input
                        type="text"
                        value={formData.requestorBirthDepartment}
                        onChange={(e) => handleInputChange('requestorBirthDepartment', e.target.value)}
                        className="w-full p-2 border rounded"
                        placeholder="Département"
                      />
                    </div>
                    <div className="md:col-span-1">
                      <label className="block text-sm font-medium mb-2">Pays de naissance</label>
                      <input
                        type="text"
                        value={formData.requestorBirthCountry}
                        onChange={(e) => handleInputChange('requestorBirthCountry', e.target.value)}
                        className="w-full p-2 border rounded"
                        placeholder="Pays"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Formulaire Personne morale */}
              {formData.requestorType === 'personne_morale' && (
                <div className="space-y-4">
                  <div className="text-sm text-gray-600 mb-4">Informations sur la personne morale</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Dénomination *</label>
                      <input
                        type="text"
                        value={formData.companyDenomination}
                        onChange={(e) => handleInputChange('companyDenomination', e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Raison sociale</label>
                      <input
                        type="text"
                        value={formData.companyReason}
                        onChange={(e) => handleInputChange('companyReason', e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">N° SIRET</label>
                      <input
                        type="text"
                        value={formData.companySiret}
                        onChange={(e) => handleInputChange('companySiret', e.target.value)}
                        className="w-full p-2 border rounded"
                        placeholder="123 456 789 00012"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Type de société</label>
                      <input
                        type="text"
                        value={formData.companyLegalForm}
                        onChange={(e) => handleInputChange('companyLegalForm', e.target.value)}
                        className="w-full p-2 border rounded"
                        placeholder="SA, SAS, SARL, SCI..."
                      />
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="text-sm text-gray-600 mb-4">Représentant de la personne morale</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Nom</label>
                        <input
                          type="text"
                          value={formData.companyRepresentativeLastName}
                          onChange={(e) => handleInputChange('companyRepresentativeLastName', e.target.value)}
                          className="w-full p-2 border rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Prénom</label>
                        <input
                          type="text"
                          value={formData.companyRepresentativeFirstName}
                          onChange={(e) => handleInputChange('companyRepresentativeFirstName', e.target.value)}
                          className="w-full p-2 border rounded"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            {/* Section 3.1 - Localisation du terrain */}
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-2">3.1 Localisation du (ou des) terrain(s)</h3>
              <div className="text-sm text-gray-600 mb-4 italic">
                Les informations et plans (voir liste des pièces à joindre) que vous fournissez doivent permettre
                à l'administration de localiser précisément le (ou les) terrain(s) concerné(s) par votre projet.
                <br /><br />
                Le terrain est constitué de l'ensemble des parcelles cadastrales d'un seul tenant appartenant à un même propriétaire.
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-sm text-gray-700">Adresse du (ou des) terrain(s)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Numéro</label>
                    <input
                      type="text"
                      value={formData.plotAddressNumber}
                      onChange={(e) => handleInputChange('plotAddressNumber', e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Voie</label>
                    <input
                      type="text"
                      value={formData.plotAddressStreet}
                      onChange={(e) => handleInputChange('plotAddressStreet', e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Lieu-dit</label>
                    <input
                      type="text"
                      value={formData.plotAddressPlace}
                      onChange={(e) => handleInputChange('plotAddressPlace', e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Localité</label>
                    <input
                      type="text"
                      value={formData.plotAddressLocality}
                      onChange={(e) => handleInputChange('plotAddressLocality', e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Code postal</label>
                    <input
                      type="text"
                      value={formData.plotAddressPostalCode}
                      onChange={(e) => handleInputChange('plotAddressPostalCode', e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Références cadastrales<sup>[3]</sup></label>
                  <div className="text-xs text-gray-500 mb-2">
                    Si votre projet porte sur plus de 3 parcelles cadastrales, veuillez renseigner une ou plusieurs annexes Références cadastrales complémentaires.
                  </div>
                  <div className="space-y-2">
                    {[1, 2, 3].map((index) => (
                      <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-2">
                        <input
                          type="text"
                          placeholder="Préfixe"
                          value={formData.plotReferences[index]?.prefix || ''}
                          onChange={(e) => {
                            const newRefs = [...formData.plotReferences];
                            if (!newRefs[index]) newRefs[index] = { prefix: '', section: '', number: '', surface: '' };
                            newRefs[index].prefix = e.target.value;
                            handleInputChange('plotReferences', newRefs);
                          }}
                          className="p-2 border rounded"
                        />
                        <input
                          type="text"
                          placeholder="Section"
                          value={formData.plotReferences[index]?.section || ''}
                          onChange={(e) => {
                            const newRefs = [...formData.plotReferences];
                            if (!newRefs[index]) newRefs[index] = { prefix: '', section: '', number: '', surface: '' };
                            newRefs[index].section = e.target.value;
                            handleInputChange('plotReferences', newRefs);
                          }}
                          className="p-2 border rounded"
                        />
                        <input
                          type="text"
                          placeholder="Numéro"
                          value={formData.plotReferences[index]?.number || ''}
                          onChange={(e) => {
                            const newRefs = [...formData.plotReferences];
                            if (!newRefs[index]) newRefs[index] = { prefix: '', section: '', number: '', surface: '' };
                            newRefs[index].number = e.target.value;
                            handleInputChange('plotReferences', newRefs);
                          }}
                          className="p-2 border rounded"
                        />
                        <input
                          type="text"
                          placeholder="Superficie de la parcelle cadastrale (en m²)"
                          value={formData.plotReferences[index]?.surface || ''}
                          onChange={(e) => {
                            const newRefs = [...formData.plotReferences];
                            if (!newRefs[index]) newRefs[index] = { prefix: '', section: '', number: '', surface: '' };
                            newRefs[index].surface = e.target.value;
                            handleInputChange('plotReferences', newRefs);
                          }}
                          className="p-2 border rounded"
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        const newRefs = [...formData.plotReferences, { prefix: '', section: '', number: '', surface: '' }];
                        handleInputChange('plotReferences', newRefs);
                      }}
                      className="px-3 py-2 bg-blue-500 text-white rounded text-sm"
                    >
                      + Ajouter une référence cadastrale
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Superficie totale du terrain (en m²)<sup>[4]</sup></label>
                  <input
                    type="text"
                    value={formData.plotTotalSurface}
                    onChange={(e) => handleInputChange('plotTotalSurface', e.target.value)}
                    className="w-full p-2 border rounded"
                  />
                </div>
              </div>
            </div>

            {/* Section 3.2 - Situation juridique du terrain */}
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-2">3.2 Situation juridique du terrain</h3>
              <div className="text-sm text-gray-600 mb-4 italic">
                Ces données, qui sont facultatives, peuvent toutefois vous permettre de faire valoir des droits à construire
                ou de bénéficier d'impositions plus favorables.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-3">Titre d'un certificat d'urbanisme pour ce terrain ?</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasUrbanismCertificate"
                        checked={formData.hasUrbanismCertificate === true}
                        onChange={(e) => handleInputChange('hasUrbanismCertificate', e.target.checked)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Oui
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasUrbanismCertificate"
                        checked={formData.hasUrbanismCertificate === false}
                        onChange={(e) => handleInputChange('hasUrbanismCertificate', e.target.checked)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Non
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasUrbanismCertificate"
                        checked={formData.hasUrbanismCertificate === undefined}
                        onChange={(e) => handleInputChange('hasUrbanismCertificate', undefined)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Je ne sais pas
                    </label>
                  </div>
                  {formData.hasUrbanismCertificateDate && (
                    <div className="mt-2">
                      <label className="block text-xs text-gray-500 mb-1">Date de décision</label>
                      <input
                        type="date"
                        value={formData.hasUrbanismCertificateDate}
                        onChange={(e) => handleInputChange('hasUrbanismCertificateDate', e.target.value)}
                        className="w-full p-1 border rounded text-sm"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3">Le terrain est situé dans un lotissement ?</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasLotissement"
                        checked={formData.hasLotissement === true}
                        onChange={(e) => handleInputChange('hasLotissement', e.target.checked)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Oui
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasLotissement"
                        checked={formData.hasLotissement === false}
                        onChange={(e) => handleInputChange('hasLotissement', e.target.checked)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Non
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasLotissement"
                        checked={formData.hasLotissement === undefined}
                        onChange={(e) => handleInputChange('hasLotissement', undefined)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Je ne sais pas
                    </label>
                  </div>
                  {formData.hasLotissementDate && (
                    <div className="mt-2">
                      <label className="block text-xs text-gray-500 mb-1">Date du lotissement</label>
                      <input
                        type="date"
                        value={formData.hasLotissementDate}
                        onChange={(e) => handleInputChange('hasLotissementDate', e.target.value)}
                        className="w-full p-1 border rounded text-sm"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3">Le terrain est situé dans une Zone d'Aménagement Concertée (Z.A.C.) ?</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasZAC"
                        checked={formData.hasZAC === true}
                        onChange={(e) => handleInputChange('hasZAC', e.target.checked)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Oui
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasZAC"
                        checked={formData.hasZAC === false}
                        onChange={(e) => handleInputChange('hasZAC', e.target.checked)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Non
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasZAC"
                        checked={formData.hasZAC === undefined}
                        onChange={(e) => handleInputChange('hasZAC', undefined)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Je ne sais pas
                    </label>
                  </div>
                  {formData.hasZACDate && (
                    <div className="mt-2">
                      <label className="block text-xs text-gray-500 mb-1">Date de la ZAC</label>
                      <input
                        type="date"
                        value={formData.hasZACDate}
                        onChange={(e) => handleInputChange('hasZACDate', e.target.value)}
                        className="w-full p-1 border rounded text-sm"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3">Le terrain fait-il partie d'un remembrement urbain (Association Foncière Urbain) ?</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasRemembrement"
                        checked={formData.hasRemembrement === true}
                        onChange={(e) => handleInputChange('hasRemembrement', e.target.checked)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Oui
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasRemembrement"
                        checked={formData.hasRemembrement === false}
                        onChange={(e) => handleInputChange('hasRemembrement', e.target.checked)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Non
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="hasRemembrement"
                        checked={formData.hasRemembrement === undefined}
                        onChange={(e) => handleInputChange('hasRemembrement', undefined)}
                        className="w-4 h-4 text-blue-600"
                      />
                      Je ne sais pas
                    </label>
                  </div>
                  {formData.hasRemembrementDate && (
                    <div className="mt-2">
                      <label className="block text-xs text-gray-500 mb-1">Date du remembrement</label>
                      <input
                        type="date"
                        value={formData.hasRemembrementDate}
                        onChange={(e) => handleInputChange('hasRemembrementDate', e.target.value)}
                        className="w-full p-1 border rounded text-sm"
                      />
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-3">
                    Le terrain est-il situé dans un périmètre ayant fait l'objet d'une convention de Projet Urbain Partenarial (P.U.P) ?
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-2">Oui</label>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="hasPUP"
                            checked={formData.hasPUP === true}
                            onChange={(e) => handleInputChange('hasPUP', e.target.checked)}
                            className="w-4 h-4 text-blue-600"
                          />
                          Oui
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="hasPUP"
                            checked={formData.hasPUP === false}
                            onChange={(e) => handleInputChange('hasPUP', e.target.checked)}
                            className="w-4 h-4 text-blue-600"
                          />
                          Non
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="hasPUP"
                            checked={formData.hasPUP === undefined}
                            onChange={(e) => handleInputChange('hasPUP', undefined)}
                            className="w-4 h-4 text-blue-600"
                          />
                          Je ne sais pas
                        </label>
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      {formData.hasPUPDate && (
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Date de la convention P.U.P</label>
                          <input
                            type="date"
                            value={formData.hasPUPDate}
                            onChange={(e) => handleInputChange('hasPUPDate', e.target.value)}
                            className="w-full p-2 border rounded text-sm"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Zone de précision pour les cas concernés */}
              {(formData.hasUrbanismCertificate || formData.hasLotissement || formData.hasZAC || formData.hasRemembrement || formData.hasPUP) && (
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <label className="block text-sm font-medium mb-2">
                    Si votre terrain est concerné par l'un des cas ci-dessus, veuillez préciser, si vous les connaissez, les dates
                    de décision ou d'autorisation, les numéros et les dénominations :
                  </label>
                  <textarea
                    value={formData.hasOtherAuthorizationType}
                    onChange={(e) => handleInputChange('hasOtherAuthorizationType', e.target.value)}
                    placeholder="Précisions sur les dates, numéros et dénominations..."
                    className="w-full p-2 border rounded h-20 text-sm"
                  />
                </div>
              )}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            {/* Section 4.1 - Nature des travaux envisagés */}
            <div className="bg-card p-6 rounded-lg border">
              <div className="text-sm text-gray-500 mb-4">À remplir pour une demande comprenant un projet de construction</div>
              <h3 className="text-lg font-semibold mb-4">4.1 Nature des travaux envisagés</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-3">Nature des travaux</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="workNature"
                        checked={formData.workNature === 'nouvelle_construction'}
                        onChange={(e) => handleInputChange('workNature', 'nouvelle_construction')}
                        className="w-4 h-4 text-blue-600"
                      />
                      Nouvelle construction
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="workNature"
                        checked={formData.workNature === 'travaux_existant'}
                        onChange={(e) => handleInputChange('workNature', 'travaux_existant')}
                        className="w-4 h-4 text-blue-600"
                      />
                      Travaux ou changement de destination<sup>[5]</sup> sur une construction existante
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="workNature"
                        checked={formData.workNature === 'cloture'}
                        onChange={(e) => handleInputChange('workNature', 'cloture')}
                        className="w-4 h-4 text-blue-600"
                      />
                      Clôture
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Courte description de votre projet ou de vos travaux</label>
                  <textarea
                    value={formData.workDescription}
                    onChange={(e) => handleInputChange('workDescription', e.target.value)}
                    placeholder="Décrivez brièvement votre projet..."
                    className="w-full p-2 border rounded h-24"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.workHasAgrivoltaic}
                      onChange={(e) => handleInputChange('workHasAgrivoltaic', e.target.checked)}
                      className="w-4 h-4"
                    />
                    Votre projet porte sur une installation agrivoltaïque
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Si votre projet nécessite une puissance électrique supérieure à 12 kVA monophasé (ou 36 kVA triphasé),<br/>
                      indiquez la puissance électrique nécessaire à votre projet :
                    </label>
                    <input
                      type="text"
                      value={formData.workElectricPower}
                      onChange={(e) => handleInputChange('workElectricPower', e.target.value)}
                      placeholder="kVA"
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Si votre projet est un ouvrage de production d'électricité à partir de l'énergie solaire installé sur le sol ou d'ombrières photovoltaïques,<br/>
                      indiquez sa puissance crête :
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={formData.workSolarPower}
                        onChange={(e) => handleInputChange('workSolarPower', e.target.value)}
                        placeholder="kW"
                        className="flex-1 p-2 border rounded"
                      />
                      <span className="text-sm text-gray-500">et la destination principale de l'énergie produite :</span>
                    </div>
                    <select
                      value={formData.workSolarDestination}
                      onChange={(e) => handleInputChange('workSolarDestination', e.target.value)}
                      className="w-full p-2 border rounded mt-2"
                    >
                      <option value="">Sélectionner...</option>
                      <option value="autoconsommation">Autoconsommation</option>
                      <option value="revente">Revente</option>
                      <option value="mixte">Mixte</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4.2 - Informations complémentaires */}
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">4.2 Informations complémentaires</h3>

              <div className="space-y-6">
                {/* Type de travaux */}
                <div>
                  <label className="block text-sm font-medium mb-3">• Type de travaux :</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.workType.includes('piscine')}
                        onChange={(e) => {
                          const newType = e.target.checked
                            ? [...formData.workType, 'piscine']
                            : formData.workType.filter(t => t !== 'piscine');
                          handleInputChange('workType', newType);
                        }}
                        className="w-4 h-4 mr-2"
                      />
                      Piscine
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.workType.includes('garage')}
                        onChange={(e) => {
                          const newType = e.target.checked
                            ? [...formData.workType, 'garage']
                            : formData.workType.filter(t => t !== 'garage');
                          handleInputChange('workType', newType);
                        }}
                        className="w-4 h-4 mr-2"
                      />
                      Garage
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.workType.includes('veranda')}
                        onChange={(e) => {
                          const newType = e.target.checked
                            ? [...formData.workType, 'veranda']
                            : formData.workType.filter(t => t !== 'veranda');
                          handleInputChange('workType', newType);
                        }}
                        className="w-4 h-4 mr-2"
                      />
                      Véranda
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.workType.includes('abri_jardin')}
                        onChange={(e) => {
                          const newType = e.target.checked
                            ? [...formData.workType, 'abri_jardin']
                            : formData.workType.filter(t => t !== 'abri_jardin');
                          handleInputChange('workType', newType);
                        }}
                        className="w-4 h-4 mr-2"
                      />
                      Abri de jardin
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.workType.includes('surelevation')}
                        onChange={(e) => {
                          const newType = e.target.checked
                            ? [...formData.workType, 'surelevation']
                            : formData.workType.filter(t => t !== 'surelevation');
                          handleInputChange('workType', newType);
                        }}
                        className="w-4 h-4 mr-2"
                      />
                      Surélévation
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.workType.includes('niveaux_supplementaires')}
                        onChange={(e) => {
                          const newType = e.target.checked
                            ? [...formData.workType, 'niveaux_supplementaires']
                            : formData.workType.filter(t => t !== 'niveaux_supplementaires');
                          handleInputChange('workType', newType);
                        }}
                        className="w-4 h-4 mr-2"
                      />
                      Création de niveaux supplémentaires
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.workType.includes('construction')}
                        onChange={(e) => {
                          const newType = e.target.checked
                            ? [...formData.workType, 'construction']
                            : formData.workType.filter(t => t !== 'construction');
                          handleInputChange('workType', newType);
                        }}
                        className="w-4 h-4 mr-2"
                      />
                      construction
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.workType.includes('autres_annexes')}
                        onChange={(e) => {
                          const newType = e.target.checked
                            ? [...formData.workType, 'autres_annexes']
                            : formData.workType.filter(t => t !== 'autres_annexes');
                          handleInputChange('workType', newType);
                        }}
                        className="w-4 h-4 mr-2"
                      />
                      Autres annexes à l'habitation
                    </label>
                  </div>
                  <div className="mt-2">
                    <label className="block text-sm font-medium mb-2">• Extension</label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.workType.includes('extension')}
                        onChange={(e) => {
                          const newType = e.target.checked
                            ? [...formData.workType, 'extension']
                            : formData.workType.filter(t => t !== 'extension');
                          handleInputChange('workType', newType);
                        }}
                        className="w-4 h-4 mr-2"
                      />
                      Extension
                    </label>
                  </div>
                  <div className="mt-2">
                    <label className="block text-sm font-medium mb-2">• Transformation d'un garage en pièce de la</label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.workType.includes('transformation_garage')}
                        onChange={(e) => {
                          const newType = e.target.checked
                            ? [...formData.workType, 'transformation_garage']
                            : formData.workType.filter(t => t !== 'transformation_garage');
                          handleInputChange('workType', newType);
                        }}
                        className="w-4 h-4 mr-2"
                      />
                      Transformation d'un garage en pièce de la construction
                    </label>
                  </div>
                  <div className="mt-2">
                    <label className="block text-sm font-medium mb-2">Précisez :</label>
                    <input
                      type="text"
                      value={formData.workPublicServiceType}
                      onChange={(e) => handleInputChange('workPublicServiceType', e.target.value)}
                      placeholder="Précision sur les travaux..."
                      className="w-full p-2 border rounded"
                    />
                  </div>
                </div>

                {/* Nombre de logements */}
                <div>
                  <label className="block text-sm font-medium mb-3">• Nombre total de logements créés :</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Total</label>
                      <input
                        type="text"
                        value={formData.workNumberOfHousings}
                        onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                        placeholder="Nombre total"
                        className="w-full p-2 border rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Dont individuels</label>
                      <input
                        type="text"
                        value={formData.workNumberOfIndividualHousings}
                        onChange={(e) => handleInputChange('workNumberOfIndividualHousings', e.target.value)}
                        placeholder="Individuels"
                        className="w-full p-2 border rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Dont collectifs</label>
                      <input
                        type="text"
                        value={formData.workNumberOfCollectiveHousings}
                        onChange={(e) => handleInputChange('workNumberOfCollectiveHousings', e.target.value)}
                        placeholder="Collectifs"
                        className="w-full p-2 border rounded"
                      />
                    </div>
                  </div>
                </div>

                {/* Financement */}
                <div>
                  <label className="block text-sm font-medium mb-3">• Répartition du nombre total de logements créés par type de financement :</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        Logement Locatif Social :
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        Accession Sociale (hors prêt à taux zéro) :
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        Prêt à taux zéro :
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        Autres financements :
                      </label>
                    </div>
                  </div>
                </div>

                {/* Mode d'utilisation */}
                <div>
                  <label className="block text-sm font-medium mb-3">● Mode d'utilisation principale des logements :</label>
                  <div className="space-y-3">
                    <div>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="housingOccupation"
                          checked={formData.workHousingOccupation === 'occupation'}
                          onChange={(e) => handleInputChange('workHousingOccupation', 'occupation')}
                          className="w-4 h-4 text-blue-600 mr-2"
                        />
                        Occupation personnelle (particulier) ou en compte propre (personne morale)
                      </label>
                      {formData.workHousingOccupation === 'occupation' && (
                        <div className="ml-6 mt-2 space-y-2">
                          <label className="flex items-center">
                            <input
                              type="radio"
                              name="residenceType"
                              checked={formData.workIsPrincipalResidence}
                              onChange={(e) => handleInputChange('workIsPrincipalResidence', e.target.checked)}
                              className="w-4 h-4 text-blue-600 mr-2"
                            />
                            Résidence principale
                          </label>
                          <label className="flex items-center">
                            <input
                              type="radio"
                              name="residenceType"
                              checked={formData.workIsSecondaryResidence}
                              onChange={(e) => handleInputChange('workIsSecondaryResidence', e.target.checked)}
                              className="w-4 h-4 text-blue-600 mr-2"
                            />
                            Résidence secondaire
                          </label>
                        </div>
                      )}
                    </div>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="housingOccupation"
                        checked={formData.workHousingOccupation === 'vente'}
                        onChange={(e) => handleInputChange('workHousingOccupation', 'vente')}
                        className="w-4 h-4 text-blue-600 mr-2"
                      />
                      Vente
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="housingOccupation"
                        checked={formData.workHousingOccupation === 'location'}
                        onChange={(e) => handleInputChange('workHousingOccupation', 'location')}
                        className="w-4 h-4 text-blue-600 mr-2"
                      />
                      Location
                    </label>
                  </div>
                </div>

                {/* Type de résidence */}
                <div>
                  <label className="block text-sm font-medium mb-3">• Répartition du nombre de logements créés par type de résidence :</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        Résidence pour personnes âgées :
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        Résidence pour étudiants :
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        Résidence hôtelière à vocation sociale :
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        Résidence sociale :
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        pour personnes handicapées :
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        Autres :
                      </label>
                    </div>
                  </div>
                </div>

                {/* Résidence de tourisme */}
                <div>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="tourismResidence"
                      checked={formData.workHousingOccupation === 'location'}
                      onChange={(e) => handleInputChange('workHousingOccupation', 'location')}
                      className="w-4 h-4 text-blue-600 mr-2"
                    />
                    Résidence de tourisme :
                  </label>
                </div>

                {/* Nombre de chambres */}
                <div>
                  <label className="block text-sm font-medium mb-3">● Nombre de chambres créées en foyer ou dans un hébergement d'un autre type :</label>
                  <input
                    type="text"
                    value={formData.workNumberOfHousings}
                    onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                    placeholder="Nombre de chambres"
                    className="w-full p-2 border rounded"
                  />
                </div>

                {/* Répartition par pièces */}
                <div>
                  <label className="block text-sm font-medium mb-3">● Répartition du nombre de logements créés selon le nombre de pièces :</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        1 pièce
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        2 pièces
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        3 pièces
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        4 pièces
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        5 pièces
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="number"
                          value={formData.workNumberOfHousings}
                          onChange={(e) => handleInputChange('workNumberOfHousings', e.target.value)}
                          className="w-16 p-2 border rounded mr-2"
                          min="0"
                        />
                        6 pièces et plus
                      </label>
                    </div>
                  </div>
                </div>

                {/* Nombre de niveaux */}
                <div>
                  <label className="block text-sm font-medium mb-3">● Nombre de niveaux du bâtiment le plus élevé :</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">au-dessus du sol</label>
                      <input
                        type="text"
                        value={formData.workNumberOfLevels}
                        onChange={(e) => handleInputChange('workNumberOfLevels', e.target.value)}
                        placeholder="Niveaux"
                        className="w-full p-2 border rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">et au-dessous du sol</label>
                      <input
                        type="text"
                        value={formData.workNumberOfBasementLevels}
                        onChange={(e) => handleInputChange('workNumberOfBasementLevels', e.target.value)}
                        placeholder="Niveaux"
                        className="w-full p-2 border rounded"
                      />
                    </div>
                  </div>
                </div>

                {/* Destination des constructions */}
                <div>
                  <label className="block text-sm font-medium mb-3">● Information sur la destination des constructions futures en cas de réalisation au bénéfice d'un service public ou d'intérêt collectif :</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.workHasPublicServiceDestination && formData.workPublicServiceType === 'transport'}
                          onChange={(e) => {
                            if (e.target.checked) {
                              handleInputChange('workHasPublicServiceDestination', true);
                              handleInputChange('workPublicServiceType', 'transport');
                            } else {
                              handleInputChange('workHasPublicServiceDestination', false);
                            }
                          }}
                          className="w-4 h-4 mr-2"
                        />
                        Transport
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.workHasPublicServiceDestination && formData.workPublicServiceType === 'enseignement'}
                          onChange={(e) => {
                            if (e.target.checked) {
                              handleInputChange('workHasPublicServiceDestination', true);
                              handleInputChange('workPublicServiceType', 'enseignement');
                            } else {
                              handleInputChange('workHasPublicServiceDestination', false);
                            }
                          }}
                          className="w-4 h-4 mr-2"
                        />
                        Enseignement et recherche
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.workHasPublicServiceDestination && formData.workPublicServiceType === 'action_sociale'}
                          onChange={(e) => {
                            if (e.target.checked) {
                              handleInputChange('workHasPublicServiceDestination', true);
                              handleInputChange('workPublicServiceType', 'action_sociale');
                            } else {
                              handleInputChange('workHasPublicServiceDestination', false);
                            }
                          }}
                          className="w-4 h-4 mr-2"
                        />
                        Action sociale
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.workHasPublicServiceDestination && formData.workPublicServiceType === 'ouvrage_special'}
                          onChange={(e) => {
                            if (e.target.checked) {
                              handleInputChange('workHasPublicServiceDestination', true);
                              handleInputChange('workPublicServiceType', 'ouvrage_special');
                            } else {
                              handleInputChange('workHasPublicServiceDestination', false);
                            }
                          }}
                          className="w-4 h-4 mr-2"
                        />
                        Ouvrage spécial
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.workHasPublicServiceDestination && formData.workPublicServiceType === 'sante'}
                          onChange={(e) => {
                            if (e.target.checked) {
                              handleInputChange('workHasPublicServiceDestination', true);
                              handleInputChange('workPublicServiceType', 'sante');
                            } else {
                              handleInputChange('workHasPublicServiceDestination', false);
                            }
                          }}
                          className="w-4 h-4 mr-2"
                        />
                        Santé
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.workHasPublicServiceDestination && formData.workPublicServiceType === 'culture'}
                          onChange={(e) => {
                            if (e.target.checked) {
                              handleInputChange('workHasPublicServiceDestination', true);
                              handleInputChange('workPublicServiceType', 'culture');
                            } else {
                              handleInputChange('workHasPublicServiceDestination', false);
                            }
                          }}
                          className="w-4 h-4 mr-2"
                        />
                        Culture et loisir
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4.3 - Emprise au sol */}
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">4.3 Emprise au sol<sup>[6]</sup></h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Emprise au sol avant travaux (en m²)</label>
                  <input
                    type="text"
                    value={formData.workEmpriseBefore}
                    onChange={(e) => handleInputChange('workEmpriseBefore', e.target.value)}
                    placeholder="m²"
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Emprise au sol créée (en m²)</label>
                  <input
                    type="text"
                    value={formData.workEmpriseCreated}
                    onChange={(e) => handleInputChange('workEmpriseCreated', e.target.value)}
                    placeholder="m²"
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Emprise au sol supprimée (en m²)</label>
                  <input
                    type="text"
                    value={formData.workEmpriseRemoved}
                    onChange={(e) => handleInputChange('workEmpriseRemoved', e.target.value)}
                    placeholder="m²"
                    className="w-full p-2 border rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border">
              <CerfaSurfacesTable />
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-6">
                4.5 Stationnement
              </h3>

              {/* Nombre de places de stationnement */}
              <div className="mb-8">
                <h4 className="font-medium text-gray-900 mb-4">Nombre de places de stationnement</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Avant réalisation du projet :
                    </label>
                    <input
                      type="text"
                      value={formData.parkingBefore}
                      onChange={(e) => handleInputChange('parkingBefore', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Nombre de places"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Après réalisation du projet :
                    </label>
                    <input
                      type="text"
                      value={formData.parkingAfter}
                      onChange={(e) => handleInputChange('parkingAfter', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Nombre de places"
                    />
                  </div>
                </div>
              </div>

              {/* Stationnement externe */}
              <div className="space-y-8">
                <h4 className="font-medium text-gray-900 mb-4">
                  Places de stationnement affectées au projet, aménagées ou réservées en dehors du terrain sur lequel est situé le projet
                </h4>

                {/* Adresse 1 */}
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h5 className="font-medium text-gray-900 mb-4">Adresse 1 des aires de stationnement :</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Numéro :</label>
                      <input
                        type="text"
                        value={formData.parkingExternal1Number}
                        onChange={(e) => handleInputChange('parkingExternal1Number', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Numéro"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Voie :</label>
                      <input
                        type="text"
                        value={formData.parkingExternal1Address}
                        onChange={(e) => handleInputChange('parkingExternal1Address', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Nom de la voie"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Lieu-dit :</label>
                      <input
                        type="text"
                        value={formData.parkingExternal1LieuDit || ''}
                        onChange={(e) => handleInputChange('parkingExternal1LieuDit', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Lieu-dit"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Localité :</label>
                      <input
                        type="text"
                        value={formData.parkingExternal1Localite || ''}
                        onChange={(e) => handleInputChange('parkingExternal1Localite', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Ville"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Code postal :</label>
                      <input
                        type="text"
                        value={formData.parkingExternal1CodePostal || ''}
                        onChange={(e) => handleInputChange('parkingExternal1CodePostal', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Code postal"
                      />
                    </div>
                  </div>
                </div>

                {/* Adresse 2 */}
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h5 className="font-medium text-gray-900 mb-4">Adresse 2 des aires de stationnement :</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Numéro :</label>
                      <input
                        type="text"
                        value={formData.parkingExternal2Number || ''}
                        onChange={(e) => handleInputChange('parkingExternal2Number', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Numéro"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Voie :</label>
                      <input
                        type="text"
                        value={formData.parkingExternal2Address || ''}
                        onChange={(e) => handleInputChange('parkingExternal2Address', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Nom de la voie"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Lieu-dit :</label>
                      <input
                        type="text"
                        value={formData.parkingExternal2LieuDit || ''}
                        onChange={(e) => handleInputChange('parkingExternal2LieuDit', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Lieu-dit"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Localité :</label>
                      <input
                        type="text"
                        value={formData.parkingExternal2Localite || ''}
                        onChange={(e) => handleInputChange('parkingExternal2Localite', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Ville"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Code postal :</label>
                      <input
                        type="text"
                        value={formData.parkingExternal2CodePostal || ''}
                        onChange={(e) => handleInputChange('parkingExternal2CodePostal', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Code postal"
                      />
                    </div>
                  </div>
                </div>

                {/* Informations complémentaires */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre de places :</label>
                    <input
                      type="text"
                      value={formData.parkingExternal1Places}
                      onChange={(e) => handleInputChange('parkingExternal1Places', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Nombre de places"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Surface totale affectée au stationnement :</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.parkingTotalSurface}
                        onChange={(e) => handleInputChange('parkingTotalSurface', e.target.value)}
                        className="w-full p-3 pr-16 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Surface"
                      />
                      <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">m²</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">dont surface bâtie :</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.parkingBuitSurface}
                        onChange={(e) => handleInputChange('parkingBuitSurface', e.target.value)}
                        className="w-full p-3 pr-16 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Surface"
                      />
                      <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">m²</span>
                    </div>
                  </div>
                </div>

                {/* Section spéciale pour commerces et cinémas */}
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                  <h5 className="font-medium text-blue-900 mb-4">Pour les commerces et cinémas :</h5>
                  <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-blue-800 mb-2">
                        Emprise au sol des surfaces, bâties ou non, affectées au stationnement (m²) :
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.parkingCommercialSurface || ''}
                          onChange={(e) => handleInputChange('parkingCommercialSurface', e.target.value)}
                          className="w-full p-3 pr-16 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Emprise au sol"
                        />
                        <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-blue-600">m²</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-6">
                Informations pour l'application d'une législation connexe
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Indiquez si votre projet :
              </p>

              <div className="space-y-4">
                <div className="flex items-start py-4 border-b border-gray-200">
                  <label className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <input
                        type="checkbox"
                        checked={formData.hasWaterLaw}
                        onChange={(e) => handleInputChange('hasWaterLaw', e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-900">
                        Loi sur l'eau (articles L. 214-1 et suivants)
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 ml-7">
                      installation, un ouvrage, des travaux ou une activité (IOTA) soumis à déclaration
                    </p>
                  </label>
                  <div className="flex items-center gap-4 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${formData.hasWaterLaw ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {formData.hasWaterLaw ? 'Oui' : 'Non'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start py-4 border-b border-gray-200">
                  <label className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <input
                        type="checkbox"
                        checked={formData.hasEnvironmentalAuthorization}
                        onChange={(e) => handleInputChange('hasEnvironmentalAuthorization', e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-900">
                        Autorisation environnementale
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 ml-7">
                      travaux soumis à autorisation en application du L.181-1 du code de l'environnement
                    </p>
                  </label>
                  <div className="flex items-center gap-4 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${formData.hasEnvironmentalAuthorization ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {formData.hasEnvironmentalAuthorization ? 'Oui' : 'Non'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start py-4 border-b border-gray-200">
                  <label className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <input
                        type="checkbox"
                        checked={formData.hasDerogationSpecies}
                        onChange={(e) => handleInputChange('hasDerogationSpecies', e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-900">
                        Dérogation espèces protégées
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 ml-7">
                      dérogation au titre du L.411-2 4° du code de l'environnement
                    </p>
                  </label>
                  <div className="flex items-center gap-4 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${formData.hasDerogationSpecies ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {formData.hasDerogationSpecies ? 'Oui' : 'Non'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start py-4 border-b border-gray-200">
                  <label className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <input
                        type="checkbox"
                        checked={formData.hasClassifiedInstallation}
                        onChange={(e) => handleInputChange('hasClassifiedInstallation', e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-900">
                        Installation classée
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 ml-7">
                      soumise à enregistrement en application de l'article L. 512-7 du code de l'environnement
                    </p>
                  </label>
                  <div className="flex items-center gap-4 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${formData.hasClassifiedInstallation ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {formData.hasClassifiedInstallation ? 'Oui' : 'Non'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start py-4 border-b border-gray-200">
                  <label className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <input
                        type="checkbox"
                        checked={formData.hasABFApproval}
                        onChange={(e) => handleInputChange('hasABFApproval', e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-900">
                        Avis ABF
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 ml-7">
                      relève de l'article L.632-2-1 du code du patrimoine (antennes-relais, habitat indigne)
                    </p>
                  </label>
                  <div className="flex items-center gap-4 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${formData.hasABFApproval ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {formData.hasABFApproval ? 'Oui' : 'Non'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start py-4 border-b border-gray-200">
                  <label className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <input
                        type="checkbox"
                        checked={formData.hasOtherAuthorization}
                        onChange={(e) => handleInputChange('hasOtherAuthorization', e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-900">
                        Autre législation
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 ml-7">
                      demande d'autorisation ou déclaration au titre d'une autre législation
                    </p>
                  </label>
                  <div className="flex items-center gap-4 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${formData.hasOtherAuthorization ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {formData.hasOtherAuthorization ? 'Oui' : 'Non'}
                    </span>
                  </div>
                </div>

                {formData.hasOtherAuthorization && (
                  <div className="ml-4 mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Précisez laquelle :</label>
                    <input
                      type="text"
                      value={formData.hasOtherAuthorizationType}
                      onChange={(e) => handleInputChange('hasOtherAuthorizationType', e.target.value)}
                      placeholder="Type d'autorisation"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                  </div>
                )}

                <div className="flex items-start py-4 border-b border-gray-200">
                  <label className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <input
                        type="checkbox"
                        checked={formData.hasHeatNetworkObligation}
                        onChange={(e) => handleInputChange('hasHeatNetworkObligation', e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-900">
                        Raccordement réseau chaleur
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 ml-7">
                      obligation prévue à l'article L.712-3 du code de l'énergie
                    </p>
                  </label>
                  <div className="flex items-center gap-4 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${formData.hasHeatNetworkObligation ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {formData.hasHeatNetworkObligation ? 'Oui' : 'Non'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start py-4 border-b border-gray-200">
                  <label className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <input
                        type="checkbox"
                        checked={formData.hasSocialHousing}
                        onChange={(e) => handleInputChange('hasSocialHousing', e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-900">
                        Logement social
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 ml-7">
                      relève du II de l'article L. 171-4 du code de la construction et de l'habitation
                    </p>
                  </label>
                  <div className="flex items-center gap-4 ml-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${formData.hasSocialHousing ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {formData.hasSocialHousing ? 'Oui' : 'Non'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800">
                  ⚠️ Si votre projet conduit à porter atteinte à une allée d'arbres ou un alignement d'arbres bordant une voie ouverte à la circulation publique au sens de l'article L. 350-3 du code de l'environnement, une autorisation doit être obtenue ou une déclaration réalisée en application de cet article.
                </p>
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-4">
                  Indiquez si votre projet se situe dans les périmètres de protection suivants :
                </h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={formData.hasHeritageSite}
                      onChange={(e) => handleInputChange('hasHeritageSite', e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <label className="text-sm font-medium text-gray-900">
                      se situe dans le périmètre d'un site patrimonial remarquable
                    </label>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={formData.hasHistoricMonumentAbords}
                      onChange={(e) => handleInputChange('hasHistoricMonumentAbords', e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <label className="text-sm font-medium text-gray-900">
                      se situe dans les abords d'un monument historique
                    </label>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={formData.hasProtectedSite}
                      onChange={(e) => handleInputChange('hasProtectedSite', e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <label className="text-sm font-medium text-gray-900">
                      se situe dans un site classé ou en instance de classement au titre du code de l'environnement
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-6">
                6 Participation pour voirie et réseaux
              </h3>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-6">
                <p className="text-sm text-blue-800">
                  Si votre projet se situe sur un terrain soumis à la participation pour voirie et réseaux (PVR), indiquez les coordonnées du propriétaire ou celles du bénéficiaire de la promesse de vente, s'il est différent du demandeur.
                </p>
              </div>

              <div className="space-y-8">
                {/* 6.1 Pour un particulier */}
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    6.1 Pour un particulier
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                      <input
                        type="text"
                        value={formData.pvrParticularLastName}
                        onChange={(e) => handleInputChange('pvrParticularLastName', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Nom"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                      <input
                        type="text"
                        value={formData.pvrParticularFirstName}
                        onChange={(e) => handleInputChange('pvrParticularFirstName', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Prénom"
                      />
                    </div>
                  </div>
                </div>

                {/* 6.2 Pour une personne morale */}
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    6.2 Pour une personne morale
                  </h4>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Dénomination</label>
                      <input
                        type="text"
                        value={formData.pvrCompanyDenomination}
                        onChange={(e) => handleInputChange('pvrCompanyDenomination', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Dénomination"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Raison sociale</label>
                      <input
                        type="text"
                        value={formData.pvrCompanyReason}
                        onChange={(e) => handleInputChange('pvrCompanyReason', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Raison sociale"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">N° SIRET</label>
                        <input
                          type="text"
                          value={formData.pvrCompanySiret}
                          onChange={(e) => handleInputChange('pvrCompanySiret', e.target.value)}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Numéro SIRET"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Type de société</label>
                        <input
                          type="text"
                          value={formData.pvrCompanyType}
                          onChange={(e) => handleInputChange('pvrCompanyType', e.target.value)}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="SA, SCI..."
                        />
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h5 className="font-semibold text-gray-900 mb-4">Représentant de la personne morale :</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                          <input
                            type="text"
                            value={formData.pvrCompanyRepresentativeLastName}
                            onChange={(e) => handleInputChange('pvrCompanyRepresentativeLastName', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="Nom"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                          <input
                            type="text"
                            value={formData.pvrCompanyRepresentativeFirstName}
                            onChange={(e) => handleInputChange('pvrCompanyRepresentativeFirstName', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="Prénom"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h5 className="font-semibold text-gray-900 mb-4">Adresse :</h5>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Numéro :</label>
                            <input
                              type="text"
                              value={formData.pvrAddressNumber}
                              onChange={(e) => handleInputChange('pvrAddressNumber', e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="Numéro"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Voie :</label>
                            <input
                              type="text"
                              value={formData.pvrAddressStreet}
                              onChange={(e) => handleInputChange('pvrAddressStreet', e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="Nom de la voie"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Lieu-dit :</label>
                            <input
                              type="text"
                              value={formData.pvrAddressPlace}
                              onChange={(e) => handleInputChange('pvrAddressPlace', e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="Lieu-dit"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Localité :</label>
                            <input
                              type="text"
                              value={formData.pvrAddressLocality}
                              onChange={(e) => handleInputChange('pvrAddressLocality', e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="Ville"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Code postal :</label>
                            <input
                              type="text"
                              value={formData.pvrAddressPostalCode}
                              onChange={(e) => handleInputChange('pvrAddressPostalCode', e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="Code postal"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">BP :</label>
                            <input
                              type="text"
                              value={formData.pvrAddressBP}
                              onChange={(e) => handleInputChange('pvrAddressBP', e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="Boîte postale"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Si cette personne habite à l'étranger :</label>
                            <input
                              type="text"
                              value={formData.pvrAddressCedex}
                              onChange={(e) => handleInputChange('pvrAddressCedex', e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="Cedex"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Pays :</label>
                            <input
                              type="text"
                              value={formData.pvrAddressCountry}
                              onChange={(e) => handleInputChange('pvrAddressCountry', e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="Pays"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Adresse électronique :</label>
                            <input
                              type="email"
                              value={formData.pvrAddressEmail}
                              onChange={(e) => handleInputChange('pvrAddressEmail', e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="email@example.com"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Division territoriale :</label>
                      <input
                        type="text"
                        value={formData.pvrTerritorialDivision}
                        onChange={(e) => handleInputChange('pvrTerritorialDivision', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Division territoriale"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 9:
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-6">
                9 Traitement des données à caractère personnel
              </h3>

              <div className="space-y-6">
                {/* Texte de conformité RGPD */}
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <p className="text-sm text-purple-800 leading-relaxed mb-3">
                    <strong>Conformément au Règlement (UE) 2016/679</strong> relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation des données et à la loi n° 78-17 du 6 janvier 1978 relative à l'informatique, aux fichiers et aux libertés modifiée, vous disposez d'un droit d'accès et de rectification.
                  </p>
                </div>

                {/* Section 1: Traitement pour instruction */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                    <h4 className="font-semibold text-blue-900">Traitement des données à des fins d'instruction de la demande d'autorisation</h4>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 ml-8">
                    <p className="text-sm text-gray-800 leading-relaxed">
                      Vos données recueillies seront transmises aux services compétents pour l'instruction de votre demande. Pour toute information, question ou exercice de vos droits portant sur la collecte et le traitement de vos données à des fins d'instruction, veuillez prendre contact avec la mairie du lieu de dépôt de votre dossier.
                    </p>
                  </div>
                </div>

                {/* Section 2: Traitement pour statistiques */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                    <h4 className="font-semibold text-green-900">Traitements à des fins de mise en œuvre et de suivi des politiques publiques basées sur la construction neuve et de statistiques</h4>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200 ml-8">
                    <p className="text-sm text-gray-800 leading-relaxed mb-3">
                      Vos données à caractère personnel sont traitées automatiquement par le Service des données et études statistiques (SDES), service statistique ministériel de l'énergie, du logement, du transport et de l'environnement rattaché au Ministère en charge de l'urbanisme, à des fins de mise en œuvre et de suivi des politiques publiques basées sur la construction neuve et de statistiques sur le fondement des articles R. 423-75 à R. 423-79 du code de l'urbanisme.
                    </p>
                    <p className="text-sm text-gray-800 mb-3">
                      Pour toute information complémentaire, vous devez vous reporter à l'arrêté du 16 mars 2021 relatif au traitement automatisé des données d'urbanisme énumérées à l'article R. 423-76 du code de l'urbanisme dénommé « SITADEL » au ministère en charge de l'urbanisme, présent sur le site Légifrance à l'adresse suivante*.
                    </p>
                    <p className="text-sm text-gray-800 mb-3">
                      Concernant SITADEL, vous pouvez exercer vos droits d'accès et de rectification auprès du délégué à la protection des données (DPD) du ministère en charge de l'urbanisme :
                    </p>
                    <ul className="text-sm text-gray-800 mb-3 ml-4">
                      <li className="mb-1">• à l'adresse suivante : rgpd.bacs.sdes.cgdd@developpement-durable.gouv.fr ou dpd.daj.sg@developpement-durable.gouv.fr</li>
                    </ul>
                    <div className="bg-yellow-50 p-3 rounded border border-yellow-200">
                      <p className="text-sm text-yellow-800 font-medium mb-1">
                        <strong>Attention</strong> : si votre question concerne le traitement de vos données à des fins d'instruction, veuillez vous reporter au 1).
                      </p>
                    </div>
                    <p className="text-sm text-gray-800 mt-3">
                      Si vous estimez que vos droits ne sont pas respectés, vous pouvez faire une réclamation auprès de la Commission Nationale Informatique et Libertés (CNIL), à partir de son formulaire de contact https://www.cnil.fr/fr/plaintes.
                    </p>
                  </div>
                </div>

                {/* Signature section */}
                <div className="border-t pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Engagement du déclarant</h4>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
                    <p className="text-sm text-gray-800 leading-relaxed">
                      J'atteste avoir qualité pour faire cette déclaration préalable. Je certifie exacts les renseignements fournis.
                    </p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-sm text-blue-800">
                        <span>À</span>
                        <input
                          type="text"
                          value={formData.declarantLastName || ''}
                          onChange={(e) => handleInputChange('declarantLastName', e.target.value)}
                          className="w-32 p-2 border border-blue-300 rounded text-center"
                          placeholder="Nom"
                        />
                        <span className="text-blue-600">
                          {formData.declarantLastName} {formData.declarantFirstName}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>Le</span>
                        <input
                          type="date"
                          value={formData.declarationDate}
                          onChange={(e) => handleInputChange('declarationDate', e.target.value)}
                          className="p-2 border border-blue-300 rounded text-sm"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3 ml-16">
                      <span>/</span>
                      <div className="flex gap-2 items-center">
                        <div className="w-32 h-12 border border-blue-300 rounded flex items-center justify-center bg-white">
                          {formData.declarantSignature ? (
                            <img
                              src={formData.declarantSignature}
                              alt="Signature numérique"
                              className="h-10 w-full object-contain"
                            />
                          ) : (
                            <span className="text-xs text-blue-600 text-center">Signature</span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <label className="cursor-pointer bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors">
                            Télécharger
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleSignatureUpload}
                              className="hidden"
                            />
                          </label>
                          {formData.declarantSignature && (
                            <button
                              type="button"
                              onClick={() => handleInputChange('declarantSignature', '')}
                              className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors"
                            >
                              Supprimer
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-blue-800 mt-4">
                      sur le service en ligne «Gérer mes biens immobiliers» accessible depuis l'espace sécurisé du site www.impots.gouv.fr
                    </p>
                    <p className="text-xs text-blue-700 mt-2">
                      La déclaration doit être validée pour être prise en compte.
                    </p>
                  </div>
                </div>

                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <h4 className="font-semibold text-red-900 mb-2">Sanctions</h4>
                  <p className="text-sm text-red-800 leading-relaxed">
                    L'absence de déclaration dans les délais prescrits, les inexactitudes ou omissions constatées dans la déclaration sont sanctionnées par l'application de l'amende fiscale prévue à l'article 1729 C du code général des impôts.
                  </p>
                </div>

                <div className="border-t pt-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Dans le cadre d'une saisine par voie papier</h4>
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <p className="text-sm text-gray-800 leading-relaxed mb-4">
                      Votre déclaration doit être établie en deux exemplaires et doit être déposée à la mairie du lieu du projet. Vous devrez produire :
                    </p>
                    <ul className="space-y-2 text-sm text-gray-800">
                      <li className="flex items-start gap-2">
                        <span className="font-medium">•</span>
                        <span>un exemplaire supplémentaire, si votre projet se situe dans le périmètre d'un site patrimonial remarquable ou se voit appliquer une autre protection au titre des monuments historiques ;</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-medium">•</span>
                        <span>un exemplaire supplémentaire, si votre projet se situe dans un site classé, un site inscrit ou une réserve naturelle ;</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-medium">•</span>
                        <span>un exemplaire supplémentaire, si votre projet fait l'objet d'une demande de dérogation auprès de la commission régionale du patrimoine et de l'architecture ;</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-medium">•</span>
                        <span>deux exemplaires supplémentaires, si votre projet se situe dans un cœur de parc national.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="text-center text-sm text-gray-500 mt-8">
                  10 / 18
                </div>
              </div>
            </div>
          </div>
        );

      case 10:
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">10 Bordereau de dépôt des pièces jointes</h3>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-6">
                <p className="text-sm text-blue-800 mb-3">
                  Cochez les cases correspondant aux pièces jointes à votre déclaration et reportez le numéro correspondant sur la pièce jointe.
                  Pour toute précision sur le contenu exact des pièces à joindre à votre déclaration, vous pouvez vous référer à la liste détaillée qui vous a été fournie avec le formulaire de déclaration et vous renseigner auprès de la mairie ou du service départemental de l'État chargé de l'urbanisme.
                </p>
                <p className="text-sm text-blue-800 mb-3">
                  Cette liste est exhaustive et aucune autre pièce ne peut vous être demandée.
                </p>
                <p className="text-sm text-blue-800">
                  Dans le cadre d'une saisine par voie papier, vous devez fournir deux dossiers complets. Des exemplaires supplémentaires du dossier complet sont parfois prévus par le code de l'urbanisme.
                </p>
              </div>

              {/* Pièces obligatoires */}
              <div className="mb-8">
                <h4 className="text-md font-semibold mb-4 text-blue-900">1 Pièces obligatoires pour tous les dossiers</h4>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 p-2 text-left">Pièce</th>
                        <th className="border border-gray-300 p-2 text-center">Nombre d'exemplaires à fournir</th>
                        <th className="border border-gray-300 p-2 text-center">uniquement dans le cadre d'une saisine par voie papier</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">DPC1. Un plan de situation du terrain [Art. R. 431-36 a) du code de l'urbanisme]</span>
                          </div>
                        </td>
                        <td className="border border-gray-300 p-2 text-center">2</td>
                        <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier + 2 exemplaires supplémentaires</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pièces complémentaires */}
              <div className="mb-8">
                <h4 className="text-md font-semibold mb-4 text-blue-900">2 Pièces complémentaires</h4>
                <h5 className="text-md font-medium mb-3 text-green-900">À joindre si votre projet porte sur des constructions</h5>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 p-2 text-left">Pièce</th>
                        <th className="border border-gray-300 p-2 text-center">Nombre d'exemplaires à fournir</th>
                        <th className="border border-gray-300 p-2 text-center">uniquement dans le cadre d'une saisine par voie papier</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">DPC2. Un plan de masse coté dans les 3 dimensions [Art. R.431-36 b) du code de l'urbanisme]. À fournir si votre projet crée une construction ou modifie le volume d'une construction existante (exemples : véranda, abri de jardin…)</span>
                          </div>
                        </td>
                        <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                        <td className="border border-gray-300 p-2 text-center">+ 2 exemplaires supplémentaires</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">DPC3. Un plan en coupe précisant l'implantation de la construction par rapport au profil du terrain [Art. R.431-10 b) du code de l'urbanisme]. À fournir si votre projet modifie le profil du terrain (exemple : piscine enterrée)</span>
                          </div>
                        </td>
                        <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                        <td className="border border-gray-300 p-2 text-center">+ 2 exemplaires supplémentaires</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">DPC4. Un plan des façades et des toitures [Art. R.431-10 a) du code de l'urbanisme]. À fournir si votre projet les modifie (exemple : pose d'une fenêtre de toit, création d'une porte..). Inutile pour un simple ravalement de façade.</span>
                          </div>
                        </td>
                        <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                        <td className="border border-gray-300 p-2 text-center">-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Section environnement */}
              <div className="mb-8">
                <h4 className="text-md font-semibold mb-4 text-blue-900">3 Pièces complémentaires</h4>
                <h5 className="text-md font-medium mb-3 text-green-900">
                  Si vous créez ou modifiez une construction visible depuis l'espace public ou si votre projet se situe dans le périmètre d'un site patrimonial remarquable ou dans les abords des monuments historiques :
                </h5>
                <p className="text-sm text-gray-600 mb-4">
                  (En dehors de ces périmètres de protection, ces pièces doivent, par exemple, être fournies pour une piscine couverte ou une véranda qui sera visible depuis la rue mais elles ne sont pas utiles, par exemple, pour une piscine non couverte qui ne se verra pas depuis l'espace public).
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 p-2 text-left">Pièce</th>
                        <th className="border border-gray-300 p-2 text-center">Nombre d'exemplaires à fournir</th>
                        <th className="border border-gray-300 p-2 text-center">uniquement dans le cadre d'une saisine par voie papier</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">DPC6. Un document graphique permettant d'apprécier l'insertion du projet de construction dans son environnement [Art. R. 431-10 c du code de l'urbanisme][11]</span>
                          </div>
                        </td>
                        <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                        <td className="border border-gray-300 p-2 text-center">-</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">DPC7. Une photographie permettant de situer le terrain dans l'environnement proche [Art. R. 431-10 d) du code de l'urbanisme]</span>
                          </div>
                        </td>
                        <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                        <td className="border border-gray-300 p-2 text-center">-</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">DPC8. Une photographie permettant de situer le terrain dans le paysage lointain, sauf si vous justifiez qu'aucune photographie de loin n'est possible [Art. R. 431-10 d) du code de l'urbanisme]</span>
                          </div>
                        </td>
                        <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                        <td className="border border-gray-300 p-2 text-center">-</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <div className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">DPC 8-1. Une note précisant la nature de la ou des dérogations demandées et justifiant du respect des objectifs et des conditions fixées aux articles L.151-29-1, L.152-5, L.152-5-1 et L.152-6 du code de l'urbanisme pour chacune des dérogations demandées. [Art. R. 431-31-2 du code de l'urbanisme]</span>
                          </div>
                        </td>
                        <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                        <td className="border border-gray-300 p-2 text-center">-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-sm text-gray-600 italic">
                [11] Cette pièce n'est pas exigée si votre projet se situe dans un périmètre ayant fait l'objet d'un permis d'aménager.
              </div>

              {/* Pièces complémentaires - Section supplémentaire */}
              <div className="mb-8">
                <h4 className="text-md font-semibold mb-4 text-blue-900">4 Pièces complémentaires</h4>
                <h5 className="text-md font-medium mb-3 text-green-900">À joindre selon la nature et/ou la situation du projet</h5>
                <div className="space-y-6">
                  <div>
                    <h6 className="font-medium mb-2">Si votre projet porte sur des travaux nécessaires à la réalisation d'une opération de restauration immobilière ou sur un immeuble inscrit au titre des monuments historiques, sur un immeuble situé dans le périmètre d'un site patrimonial remarquable ou abords des monuments historiques ou dans un cœur de parc national :</h6>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 p-2 text-left">Pièce</th>
                            <th className="border border-gray-300 p-2 text-center">Nombre d'exemplaires à fournir</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-gray-300 p-2">
                              <div className="flex items-center gap-2">
                                <input type="checkbox" className="w-4 h-4" />
                                <span className="text-sm">DPC11. Une notice faisant apparaître les matériaux utilisés et les modalités d'exécution des travaux [Art. R. 431-14, R. 431-14-1 and R. 441-8-1 du code de l'urbanisme]</span>
                              </div>
                            </td>
                            <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h6 className="font-medium mb-2">Si votre projet se situe dans un cœur de parc national :</h6>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 p-2 text-left">Pièce</th>
                            <th className="border border-gray-300 p-2 text-center">Nombre d'exemplaires à fournir</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-gray-300 p-2">
                              <div className="flex items-center gap-2">
                                <input type="checkbox" className="w-4 h-4" />
                                <span className="text-sm">DPC11-1. Le dossier prévu au II de l'article R. 331-19 du code de l'environnement [Art. R. 431-14-1 et R. 441-8-1 du code de l'urbanisme]</span>
                              </div>
                            </td>
                            <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h6 className="font-medium mb-2">Si votre projet est soumis à l'obligation de réaliser une étude d'impact :</h6>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 p-2 text-left">Pièce</th>
                            <th className="border border-gray-300 p-2 text-center">Nombre d'exemplaires à fournir</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-gray-300 p-2">
                              <div className="flex items-center gap-2">
                                <input type="checkbox" className="w-4 h-4" />
                                <span className="text-sm">DPC11-1-1. L'étude d'impact ou la décision de dispense d'une telle étude [Art. R. 431-16 a) du code de l'urbanisme]</span>
                              </div>
                            </td>
                            <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 p-2">
                              <div className="flex items-center gap-2">
                                <input type="checkbox" className="w-4 h-4" />
                                <span className="text-sm">DPC11-1-2. L'étude d'impact actualisée ainsi que les avis de l'autorité environnementale, des collectivités territoriales et leurs groupements intéressés par le projet [Art. R. 431-16 b) du code de l'urbanisme]</span>
                              </div>
                            </td>
                            <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h6 className="font-medium mb-2">Si votre projet doit faire l'objet d'une évaluation de ses incidences sur un site Natura 2000 en application de l'article L.414-4 du code de l'environnement :</h6>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 p-2 text-left">Pièce</th>
                            <th className="border border-gray-300 p-2 text-center">Nombre d'exemplaires à fournir</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-gray-300 p-2">
                              <div className="flex items-center gap-2">
                                <input type="checkbox" className="w-4 h-4" />
                                <span className="text-sm">DPC11-2. Le dossier d'évaluation des incidences prévu à l'art. R. 414-23 du code de l'environnement ou l'étude d'impact en tenant lieu [Art. R. 431-16 c) du code de l'urbanisme]</span>
                              </div>
                            </td>
                            <td className="border border-gray-300 p-2 text-center">1 exemplaire par dossier</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 11:
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-4">11 Données personnelles</h3>
              <div className="space-y-4">
                <div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.dataProcessingConsent}
                      onChange={(e) => handleInputChange('dataProcessingConsent', e.target.checked)}
                      className="w-4 h-4"
                    />
                    J'autorise le traitement de mes données personnelles
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Date de traitement</label>
                  <input
                    type="date"
                    value={formData.dataProcessingDate}
                    onChange={(e) => handleInputChange('dataProcessingDate', e.target.value)}
                    className="w-full p-2 border rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Page non trouvée</div>;
    }
  };

  return (
    <div className="max-w-screen-xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Formulaire CERFA</h1>
            <p className="text-gray-600">Déclaration préalable de travaux - Urbanisme</p>
          </div>
          <div className="flex items-center gap-2">
            <Save className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-gray-500">Enregistré</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Progression</span>
            <span className="text-sm text-gray-500">Page {currentPage} sur {totalPages}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentPage / totalPages) * 100}%` }}
            />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === page
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Page {page}
            </button>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit}>
        {renderPage()}

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <button
            type="button"
            onClick={goToPrevPage}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-lg ${
              currentPage === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <ChevronLeft className="w-4 h-4 inline mr-1" />
            Précédent
          </button>

          <div className="flex gap-2">
            {currentPage < totalPages && (
              <button
                type="button"
                onClick={goToNextPage}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Suivant
                <ChevronRight className="w-4 h-4 inline ml-1" />
              </button>
            )}
            {currentPage === totalPages && (
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Soumettre
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Footer */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Notice légale
          </h4>
          <p className="text-sm text-blue-700">
            Ce formulaire est une déclaration préalable obligatoire pour tous les travaux d'urbanisme.
            Toute fausse déclaration est passible de sanctions pénales.
          </p>
        </div>
      </div>
    </div>
  );
}