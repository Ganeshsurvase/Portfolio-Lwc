import { LightningElement, track } from 'lwc';
import profilePic from '@salesforce/resourceUrl/profileImage';
import rangerBadge from '@salesforce/resourceUrl/rangerBadge';
import trailheadIcon from '@salesforce/resourceUrl/trailheadIcon';
import linkedinIcon from '@salesforce/resourceUrl/linkedinIcon';
import resumeFile from '@salesforce/resourceUrl/resumeFile';
import certBadge1 from '@salesforce/resourceUrl/salesforceCertifiedBadge1';
import certBadge2 from '@salesforce/resourceUrl/salesforceCertifiedBadge2';

export default class PortfolioComponent extends LightningElement {
  // ===== Basic Info =====
  name = 'Ganesh Survase';
  title = 'Salesforce Developer';
  location = 'Pune, India';
  email = 'survaseganesh789@gmail.com';
  phone = '+91 9689675832';
  address = 'At Post Gudsur, Tq. Udgir, Dist. Latur.';
  badges = '763';
  points = '222225';
  trails = '99';


  // ===== Image URLs =====
  profilePicUrl = profilePic;
  rangerBadgeUrl = rangerBadge;
  trailheadIcon = trailheadIcon;
  linkedinIconUrl = linkedinIcon;
  certBadge1Url = certBadge1;
  certBadge2Url = certBadge2;

  linkedinUrl = 'https://www.linkedin.com/in/ganesh-survase-789/';
  trailheadUrl = 'https://www.salesforce.com/trailblazer/ifu2e5f18d4m79c5j2/';

  // ===== Tabs =====
  @track activeTab = 'summary';
  @track showDropdown = false;
  

  get isSummary() {
    return this.activeTab === 'summary';
  }
  get isWork() {
    return this.activeTab === 'work';
  }
  get isSkills() {
    return this.activeTab === 'skills';
  }
  get isEducation() {
    return this.activeTab === 'education';
  }
  get isCertifications() {
    return this.activeTab === 'certifications';
  }

  get summaryTabClass() {
    return this.activeTab === 'summary' ? 'tab-item active' : 'tab-item';
  }
  get workTabClass() {
    return this.activeTab === 'work' ? 'tab-item active' : 'tab-item';
  }
  get skillsTabClass() {
    return this.activeTab === 'skills' ? 'tab-item active' : 'tab-item';
  }
  get educationTabClass() {
    return this.activeTab === 'education' ? 'tab-item active' : 'tab-item';
  }
  get certTabClass() {
    return this.activeTab === 'certifications' ? 'tab-item active' : 'tab-item';
  }

  handleTabClick(event) {
    this.activeTab = event.currentTarget.dataset.tab;
    this.showDropdown = false;
  }

  toggleDropdown(event) {
    event.stopPropagation();
    this.showDropdown = !this.showDropdown;
  }

  handleDropdownSelect(event) {
    event.stopPropagation();
    this.activeTab = event.currentTarget.dataset.tab;
    this.showDropdown = false;
  }

  // ===== Work Experience (Accordion Style) =====
 
  @track workData = [
    {
      id: '1',
      title: 'Salesforce Developer',
      company: 'CloudDays Technologies Pvt.Ltd, pune, India',
      duration: '14/7/2025 - Current',
      isExpanded: false,
      _children: [
        {
          details: [
            'Build low code solution designs.',
            'Worked on installing managed packages.',
            'Gained experience in working on Scheduled flows.',
            'Worked on integration between Okta and Salesforce.',
            'Worked on code optimizations using apex.'
          ]
        }
      ]
    },
    {
   
      id: '2',
      title: 'Salesforce Developer',
      company: 'RIDL Soft Pvt.Ltd, pune, India',
      duration: '4/1/2025 - 2/06/2025',
      isExpanded: false,
      _children: [
        {
          details: [
            'Build low code solution designs.',
            'Worked on installing managed packages.',
            'Gained experience in working on Scheduled flows.',
            'Worked on integration between Okta and Salesforce.',
            'Worked on code optimizations using apex.'
          ]
        }
      ]
    }
  ];

  // Preprocess to avoid computed property in template
  get processedWorkData() {
    return this.workData.map(job => ({
      ...job,
      details: job._children?.[0]?.details || []
    }));
  }
  toggleJob(event) {
    const title = event.currentTarget.querySelector('.job-title').textContent;
    this.workData = this.workData.map(job => ({
      ...job,
      isExpanded: job.title === title ? !job.isExpanded : job.isExpanded
    }));
  }


  // ===== Education =====
  eduGridColumns = [
    { label: 'Institute', fieldName: 'name', type: 'text' },
    { label: 'Title', fieldName: 'title', type: 'text' },
    { label: 'Year', fieldName: 'year', type: 'text' }
  ];

  eduGridData = [
    {
      name: 'Tulsiramji Gaikwad Patil Engineering & Technology College Nagpur.',
      title: 'MCA',
      year: '2024'
    },
    {
      name: 'Swami Ramanand Teerth Marathwada University Nanded.',
      title: 'BCS',
      year: '2021'
    },
    { name: 'Sanjeevani Mahavidyalay Chapoli.',
       title: '12th', 
       year: '2017' },
    {
      name: 'Ahilayadevi Holkar Higher Secondary School Ahmedpur.',
      title: '10th',
      year: '2015'
    },
  ];


  // ===== Resume Download =====
  downloadResume() {
    const link = document.createElement('a');
    link.href = resumeFile;
    link.download = 'Ganesh_Survase_Resume.pdf';
    link.click();
  }
}


