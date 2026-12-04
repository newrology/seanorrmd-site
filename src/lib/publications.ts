/**
 * Bibliography shown on /publications. Newest first within each list.
 *
 * Every entry was checked on Dec 4, 2026 against at least one primary
 * record (PubMed, the publisher's DOI record, or the journal's own page)
 * and against Dr. Orr's public ORCID record. Citation details follow the
 * indexed record, not the CV, where the two differ. Add an entry only once
 * it can be checked the same way.
 */

export const ORCID_ID = "0009-0002-1090-6685";
export const ORCID_URL = `https://orcid.org/${ORCID_ID}`;
export const BIBLIOGRAPHY_CHECKED = "2026-12-04";

export type Work = {
  /** Authors as printed in the indexed record. Dr. Orr's name is matched by ORR_PATTERN. */
  authors: string[];
  /** True when the record lists more authors than shown. */
  etAl?: boolean;
  title: string;
  /** Journal or meeting name, spelled out. */
  venue: string;
  year: number;
  /** Volume(issue):pages when the work was printed in a journal. */
  details?: string;
  /** City and month, for meeting presentations not printed in a journal. */
  place?: string;
  /** Short label such as "Review" or "In Spanish". */
  note?: string;
  doi?: string;
  pmid?: string;
  pmcid?: string;
  /** Publisher page when there is no DOI. */
  url?: string;
  /** The work appears on Dr. Orr's public ORCID record. */
  onOrcid: boolean;
};

export const ORR_PATTERN = /^Orr S/;

export const ARTICLES: Work[] = [
  {
    authors: ["Baldwin K", "Orr S", "Briand M", "Piazza C", "Veydt A", "McCoy S"],
    title: "Acute ischemic stroke update",
    venue: "Pharmacotherapy",
    year: 2010,
    details: "30(5):493-514",
    note: "Review",
    doi: "10.1592/phco.30.5.493",
    pmid: "20412000",
    onOrcid: true,
  },
  {
    authors: ["Orr SC"],
    title: "Novel biomarkers and therapeutic options to address neuronal injury",
    venue: "US Neurology",
    year: 2008,
    details: "4(1):26-30",
    doi: "10.17925/USN.2008.04.01.26",
    onOrcid: true,
  },
  {
    authors: ["Ruiz de Sánchez C", "Piedra LM", "Orr SC"],
    title:
      "Tratamiento endovascular cerebral simultáneo en múltiples vasos: reporte de dos casos y revisión de literatura",
    venue: "Universitas Médica",
    year: 2008,
    details: "49(4):523-535",
    note: "Case report, in Spanish",
    onOrcid: true,
  },
  {
    authors: ["Howard VJ", "McClure LA", "Meschia JF", "Pulley L", "Orr SC", "Friday GH"],
    title:
      "High prevalence of stroke symptoms among persons without a diagnosis of stroke or transient ischemic attack in a general population: the REasons for Geographic And Racial Differences in Stroke (REGARDS) study",
    venue: "Archives of Internal Medicine",
    year: 2006,
    details: "166(18):1952-1958",
    doi: "10.1001/archinte.166.18.1952",
    pmid: "17030827",
    onOrcid: true,
  },
  {
    authors: ["Howard VJ", "Acker J", "Gomez CR", "Griffies AH", "Magers W", "Michael M 3rd", "Orr SC"],
    etAl: true,
    title:
      "An approach to coordinate efforts to reduce the public health burden of stroke: the Delta States Stroke Consortium",
    venue: "Preventing Chronic Disease",
    year: 2004,
    details: "1(4):A19",
    pmid: "15670451",
    pmcid: "PMC1277959",
    onOrcid: true,
  },
  {
    authors: ["Howard JH", "Dod HS", "Nanda NC", "Orr S", "Rao GL"],
    title:
      "Images in geriatric cardiology: transpharyngeal ultrasound evaluation of internal carotid artery stent in an octogenarian",
    venue: "American Journal of Geriatric Cardiology",
    year: 2003,
    details: "12(6):375-376",
    doi: "10.1111/j.1076-7460.2003.02691.x",
    pmid: "14610391",
    onOrcid: true,
  },
  {
    authors: ["Aaluri S", "Miller AP", "Nanda NC", "Orr SC", "Nekkanti RS", "Gomez CR"],
    title: "Transesophageal echocardiographic detection of left vertebral artery origin stenosis",
    venue: "Echocardiography",
    year: 2002,
    details: "19(8):695-697",
    doi: "10.1046/j.1540-8175.2002.00695.x",
    pmid: "12487642",
    onOrcid: true,
  },
  {
    authors: ["Gomez CR", "Orr SC", "Soto RD"],
    title: "Neuroendovascular rescue: interventional treatment of acute ischemic stroke",
    venue: "Current Treatment Options in Cardiovascular Medicine",
    year: 2002,
    details: "4(5):405-419",
    doi: "10.1007/s11936-002-0020-6",
    pmid: "12194813",
    onOrcid: true,
  },
  {
    authors: ["Gomez CR", "Orr SC"],
    title: "Angioplasty and stenting for primary treatment of intracranial arterial stenoses",
    venue: "Archives of Neurology",
    year: 2001,
    details: "58(10):1687-1690",
    doi: "10.1001/archneur.58.10.1687",
    pmid: "11594931",
    onOrcid: true,
  },
  {
    authors: ["Orr SC", "Gomez CR"],
    title: "Controversies about tissue plasminogen activator: extending the window of therapy",
    venue: "Current Atherosclerosis Reports",
    year: 2001,
    details: "3(4):313-320",
    note: "Review",
    doi: "10.1007/s11883-001-0025-8",
    pmid: "11389797",
    onOrcid: true,
  },
  {
    authors: ["Gomez CR", "Orr SC"],
    title: "Extracranial carotid and vertebral artery stenting",
    venue: "Seminars in Cerebrovascular Diseases and Stroke",
    year: 2001,
    details: "1(1):2-17",
    note: "Invited review",
    doi: "10.1053/scds.2001.24077",
    onOrcid: true,
  },
  {
    authors: ["Gomez CR", "Orr SC"],
    title: "Elective intracranial arterial stenting",
    venue: "Seminars in Cerebrovascular Diseases and Stroke",
    year: 2001,
    details: "1(1):30-38",
    note: "Invited review",
    doi: "10.1053/S1528-9931(01)80016-9",
    onOrcid: true,
  },
];

export const ABSTRACTS: Work[] = [
  {
    authors: ["Sugg RM", "Soto RD", "Orr SC", "Gomez CR"],
    title: "Elective endovascular reconstruction of the extracranial arteries for stroke prevention",
    venue: "Southern Medical Journal",
    year: 2003,
    details: "96(10 Suppl):S73",
    note: "Abstract PSN-5",
    onOrcid: true,
  },
  {
    authors: ["Gomez CR", "Acker JE", "Lemons NV", "Bowling SM", "Soto RD", "Orr SC", "Rhodes JD", "Coupland DJ"],
    title:
      "Stroke recognition and EMS activation have the greatest impact on prehospital transportation of stroke patients: the STEP experience",
    venue: "Stroke (28th International Stroke Conference)",
    year: 2003,
    details: "34(1):285",
    onOrcid: true,
  },
  {
    authors: ["Gomez CR", "Misra VK", "Campbell MS", "Kadimi S", "Soto RD", "Orr SC"],
    title: "Elective stenting of intracranial stenosis is a safe and durable procedure",
    venue: "Stroke (28th International Stroke Conference)",
    year: 2003,
    details: "34(1):307",
    onOrcid: true,
  },
  {
    authors: ["Soto RD", "Orr SC", "Misra VK", "Gomez CR"],
    title:
      "Aspirin and clopidogrel in combination reduce complications of elective angioplasty and stenting of the cerebral arteries",
    venue: "Stroke (28th International Stroke Conference)",
    year: 2003,
    details: "34(1):309",
    onOrcid: true,
  },
  {
    authors: ["Rhodes JD", "Lemons NV", "Coupland DJ", "Orr SC", "Soto RD", "Gomez CR"],
    title:
      "Simultaneous application of vibrating vest and cough assist device improve respiratory function in stroke patient",
    venue: "Stroke (28th International Stroke Conference)",
    year: 2003,
    details: "34(1):314-315",
    onOrcid: true,
  },
  {
    authors: ["Gomez CR", "Misra VK", "Soto RD", "Orr SC"],
    title: "Elective stenting of stenotic lesions of the extracranial vertebral arteries is a safe and durable procedure",
    venue: "28th International Stroke Conference",
    year: 2003,
    place: "Phoenix, Arizona, February 2003",
    onOrcid: true,
  },
  {
    authors: ["Gomez CR", "Orr SC"],
    title: "Fibrinolytic therapy of intracranial hemorrhage",
    venue: "51st Annual Meeting of the American Academy of Neurology",
    year: 1999,
    place: "Toronto, April 1999",
    onOrcid: true,
  },
  {
    authors: ["Orr SC", "Zesiewicz TA"],
    title: "Combined modes of thrombolysis in a patient with cerebral venous thrombosis",
    venue: "21st Annual Meeting of the American Society of Neuroimaging",
    year: 1998,
    place: "Orlando, February 1998",
    onOrcid: true,
  },
];

export function doiUrl(doi: string) {
  return `https://doi.org/${doi}`;
}

export function pubmedUrl(pmid: string) {
  return `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
}

export function pmcUrl(pmcid: string) {
  return `https://pmc.ncbi.nlm.nih.gov/articles/${pmcid}/`;
}
