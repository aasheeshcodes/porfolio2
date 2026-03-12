export const data = {
  name: 'Ashish Agrawal',
  title: 'Full-Stack Web Developer',
  tagline: 'WordPress Specialist · Git · MySQL · Frontend',
  email: 'ashish.htmlcoder@gmail.com',
  phone: '+91 9667 001 596',
  location: 'Gurugram, Haryana – 122015',
  summary:
    'Results-driven Full-Stack Web Developer with 10+ years of expertise in frontend technologies, WordPress customisation, MySQL administration, and Git version control. Skilled in building responsive, SEO-optimised websites, managing Linux servers via SSH, and achieving 90+ GTmetrix / PageSpeed scores.',

  skills: [
    { name: 'HTML5 / CSS3 / SASS',        pct: 95, category: 'Frontend' },
    { name: 'Bootstrap 3, 4 & 5',         pct: 93, category: 'Frontend' },
    { name: 'JavaScript (ES6+) / jQuery', pct: 82, category: 'Frontend' },
    { name: 'WordPress / WooCommerce',    pct: 90, category: 'CMS' },
    { name: 'MySQL / SQL',                pct: 75, category: 'Backend' },
    { name: 'Git & Version Control',      pct: 85, category: 'DevOps' },
    { name: 'Nginx / SSH / Linux CLI',    pct: 70, category: 'DevOps' },
    { name: 'React (Intermediate)',       pct: 55, category: 'Frontend' },
    { name: 'SEO / Core Web Vitals',      pct: 88, category: 'Performance' },
  ],

  tools: ['GitHub', 'Bitbucket', 'JIRA', 'Elementor', 'WooCommerce',
    'Photoshop', 'Canva', 'GTmetrix', 'PageSpeed', 'JSON-LD', 'Schema Markup', 'SSH', 'LAMP Stack'],

  techSkills: [
    { cat: 'Languages',        detail: 'JavaScript (ES6+), HTML5, CSS3/SASS, SQL' },
    { cat: 'CSS Frameworks',   detail: 'Bootstrap 3, 4 & 5, Responsive Grid Systems' },
    { cat: 'CMS & Platforms',  detail: 'WordPress, WooCommerce, Elementor, Custom Themes & Plugins' },
    { cat: 'Database',         detail: 'MySQL – Query Optimisation, Schema Design, Backup & Restore' },
    { cat: 'Server & Tools',   detail: 'Nginx, SSH, Linux CLI, LAMP Stack Configuration' },
    { cat: 'Git',              detail: 'init / clone / commit / push / merge / rebase / stash / revert — GitHub, Bitbucket' },
    { cat: 'React',            detail: 'Intermediate – component-based UI development' },
    { cat: 'SEO & Schema',     detail: 'On-Page SEO, JSON-LD Schema Markup, Sitemaps, Core Web Vitals' },
  ],

  experience: [
    {
      title:    'Sr. Front End Developer',
      company:  'Acefone Software Pvt. Ltd.',
      location: 'Gurugram, HR',
      period:   'Jul 2021 – Present',
      current:  true,
      bullets: [
        'Managed end-to-end website development projects with full cross-browser and multi-platform compatibility.',
        'Built web pages using HTML, CSS & JavaScript; integrated customised WordPress themes.',
        'Managed MySQL databases; customised WordPress via functions.php using JavaScript hooks.',
        'Configured Nginx; managed database backups and server administration via SSH.',
        'Used Git for version control — branching, merging, rebasing, conflict resolution via GitHub/Bitbucket; tracked tasks in JIRA.',
        'Developed a custom WordPress plugin to fetch country-wise pricing data from Excel files and dynamically display it on WordPress pages.',
        'Improved GTmetrix & Google PageSpeed scores consistently above 90.',
      ],
    },
    {
      title:    'Sr. UI Designer',
      company:  'Pan India Internet Pvt. Ltd. (PIIPL)',
      location: 'Noida, UP',
      period:   'Jul 2017 – Dec 2020',
      current:  false,
      bullets: [
        'Designed & maintained company websites including panindia.in and indiaonline.in.',
        'Built data-driven responsive marketing email templates.',
        'Created wireframes & prototypes converted into functional responsive digital products.',
        'Performed QA & troubleshooting across multiple desktop and mobile devices.',
        'Created landing pages using WordPress CMS.',
      ],
    },
    {
      title:    'Web Designer',
      company:  'Incredible India Techexpert Pvt. Ltd.',
      location: 'Noida, UP',
      period:   'Feb 2017 – Jul 2017',
      current:  false,
      bullets: [
        'Developed web pages with HTML, CSS & Bootstrap; converted PSD designs to HTML.',
        'Designed images, logos and banners; maintained and updated company websites.',
      ],
    },
    {
      title:    'Graphic Designer',
      company:  'Crest Premedia Solutions Pvt. Ltd.',
      location: 'Pune, MH',
      period:   'Mar 2013 – Aug 2016',
      current:  false,
      bullets: [
        'Designed brochures, logos, banners and covers with strong layout and typography skills.',
        'Designed web templates in Photoshop with selection of colours, images and typefaces.',
      ],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Computer Application (BCA)',
      institute: 'Makhanlal University',
      location: 'Bhopal, M.P.',
    },
    {
      degree: 'Certification in Web Designing',
      institute: 'Bitcode Technologies',
      location: 'Pune',
    },
  ],

  projects: [
    {
      title: 'Excel-to-WordPress Pricing Plugin',
      desc:  'Custom WordPress plugin that reads country-wise pricing data from Excel files and dynamically renders it on WordPress pages — eliminating manual data entry.',
      tags:  ['WordPress', 'PHP', 'MySQL', 'Excel', 'jQuery'],
      highlight: true,
    },
    {
      title: 'GTmetrix 90+ Performance Optimisation',
      desc:  'Systematic performance audit and optimisation of corporate websites — image compression, lazy loading, caching, CSS/JS minification — achieving 90+ scores.',
      tags:  ['Performance', 'GTmetrix', 'PageSpeed', 'SEO', 'WordPress'],
      highlight: false,
    },
    {
      title: 'Custom WordPress Theme Development',
      desc:  'End-to-end custom theme architecture with custom post types, shortcodes, widget areas and functions.php hooks for flexible content management.',
      tags:  ['WordPress', 'PHP', 'CSS', 'JavaScript', 'Elementor'],
      highlight: false,
    },
    {
      title: 'JSON-LD Schema Markup Implementation',
      desc:  'Structured data implementation (FAQ, Article, Product, Breadcrumb, LocalBusiness) for rich search results and improved organic visibility.',
      tags:  ['SEO', 'JSON-LD', 'Schema.org', 'HTML5'],
      highlight: false,
    },
    {
      title: 'Responsive HTML Email System',
      desc:  'Data-driven responsive email template system built with table-based HTML ensuring consistent rendering across 20+ email clients.',
      tags:  ['HTML Email', 'CSS', 'Responsive', 'Marketing'],
      highlight: false,
    },
    {
      title: 'Company Website Suite — PIIPL',
      desc:  'Designed and maintained multiple brand websites (panindia.in, indiaonline.in) with WordPress CMS, landing pages and QA across all devices.',
      tags:  ['WordPress', 'HTML', 'CSS', 'Bootstrap', 'QA'],
      highlight: false,
    },
  ],
}
