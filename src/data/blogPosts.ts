export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeSnippet?: {
    language: string;
    caption: string;
    code: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  category:
    | 'Cloud & AWS'
    | 'Infrastructure & Networking'
    | 'Linux & DevOps'
    | 'Technology Management'
    | 'Research & Innovation';
  publishedDate: string;
  readTime: string;
  summary: string;
  tags: string[];
  sections: BlogSection[];
}

/**
 * Static Blog Content Store
 * Add or update articles here without modifying any React components or layout code.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'private-cloud-to-aws-mental-models-for-cloud-learners',
    title: 'From Private Cloud to AWS: Mental Models That Connect Virtualization and Public Cloud',
    category: 'Cloud & AWS',
    publishedDate: 'November 2026',
    readTime: '6 min read',
    summary:
      'How hands-on exposure to Nutanix hyperconverged infrastructure and data-center virtualization makes learning AWS compute, storage, and VPC networking significantly clearer.',
    tags: ['AWS', 'Nutanix', 'Cloud Architecture', 'Virtualization'],
    sections: [
      {
        heading: 'Why Infrastructure Foundations Accelerate Public Cloud Learning',
        paragraphs: [
          'When transitioning from private cloud environments like Nutanix AHV into an AWS Cloud Engineering apprenticeship, it is tempting to treat public cloud services as completely separate abstractions. In reality, almost every foundational AWS building block maps cleanly onto enterprise infrastructure principles.',
          'Understanding what a hypervisor schedules, how storage pools replicate blocks, and how VLANs isolate traffic gives you immediate intuition when configuring EC2 instance families, EBS volumes, and VPC subnets.',
        ],
      },
      {
        heading: 'Translating Core Primitives Across Environments',
        paragraphs: [
          'In my preparation for the AWS Solutions Architect – Associate track alongside my NCP-MCI 7 studies, keeping a side-by-side mental map prevented memorization fatigue and sharpened troubleshooting:',
        ],
        bullets: [
          'Compute & Placement: Private cluster hosts and AHV VMs parallel AWS EC2 instances distributed across Availability Zones.',
          'Network Isolation: Enterprise VLAN segmentation and routing tables translate directly into VPC CIDRs, public/private subnets, route tables, and security groups.',
          'Storage Tiers: Separating hot operational storage from archival snapshots maps naturally to EBS gp3 volumes versus S3 Standard and Glacier tiers.',
          'Governance: Role-based Prism access controls reinforce the same least-privilege mindset required when authoring AWS IAM policies.',
        ],
      },
      {
        heading: 'Key Takeaway for Aspiring Cloud Engineers',
        paragraphs: [
          'Treat AWS consoles and CLI labs as programmable infrastructure rather than magic buttons. When you ask "what happens at the OS, network, and storage layer underneath this API call?", both private and public cloud architectures become much easier to reason about.',
        ],
      },
    ],
  },
  {
    slug: 'linux-and-networking-diagnostic-checklist-for-cloud-labs',
    title: 'A Practical Linux & Networking Diagnostic Checklist for Everyday Cloud Labs',
    category: 'Linux & DevOps',
    publishedDate: 'October 2026',
    readTime: '5 min read',
    summary:
      'A repeatable bottom-up troubleshooting sequence using ss, ip, dig, curl, and systemd to diagnose connectivity and service issues without guesswork.',
    tags: ['Linux', 'Networking', 'DevOps', 'Troubleshooting'],
    sections: [
      {
        heading: 'Stop Guessing — Isolate One Layer at a Time',
        paragraphs: [
          'Whether troubleshooting a local server workstation during an IT support internship or debugging why an EC2 web service refuses connections in an AWS sandbox, random restarts rarely teach you what broke. A layered five-minute check catches over 90% of configuration errors.',
        ],
      },
      {
        heading: 'The Five-Step Verification Sequence',
        paragraphs: [
          'Before touching firewall rules or rebuilding containers, verify the host from the inside out:',
        ],
        codeSnippet: {
          language: 'bash',
          caption: 'Quick host, socket, DNS, and HTTP verification commands',
          code: `# 1. Verify interface & default route
ip -br addr && ip route

# 2. Confirm the application is actually listening on the expected port
ss -tulpn | grep -E ':80|:443|:5000'

# 3. Inspect service health & recent logs
systemctl status nginx --no-pager
journalctl -u nginx -n 30 --no-pager

# 4. Validate DNS resolution & HTTP response headers
dig +short bishantprasadbidari.com.np
curl -I http://127.0.0.1:5000`,
        },
        bullets: [
          'If curl succeeds on 127.0.0.1 but fails externally, check bind address (0.0.0.0 vs 127.0.0.1), host firewall, and cloud Security Groups / NACLs.',
          'If DNS returns NXDOMAIN or stale records, isolate resolver issues with dig @1.1.1.1 before debugging the web server.',
          'Always document the root cause and fix in a short runbook note so the team never loses the same hour twice.',
        ],
      },
    ],
  },
  {
    slug: 'bridging-engineering-and-business-with-lightweight-project-coordination',
    title: 'Bridging Engineering and Business: Lightweight Agile Coordination That Actually Ships',
    category: 'Technology Management',
    publishedDate: 'September 2026',
    readTime: '5 min read',
    summary:
      'Lessons from BIM studies, Skill Lab Agile/Scrum training, and leading Vayu Technology Labs on keeping documentation concise and stakeholders aligned.',
    tags: ['Project Management', 'Agile', 'Kanban', 'Leadership'],
    sections: [
      {
        heading: 'Process Should Serve Clarity, Not Create Paperwork',
        paragraphs: [
          'Working at the intersection of technology and management teaches an early lesson: heavyweight ceremonies slow down small teams, while zero structure creates scope creep and missed expectations. The sweet spot is lightweight, visible coordination.',
        ],
      },
      {
        heading: 'Four Habits That Keep Small Tech Teams Aligned',
        paragraphs: [
          'Across hackathon sprints, academic research builds, and client web projects at Vayu Technology Labs, four simple practices consistently outperform complex trackers:',
        ],
        bullets: [
          'One-Page Scope Brief: Define the problem, non-goals, target user, and "what done looks like" before opening an editor.',
          'Focused Kanban Flow: Limit work-in-progress columns (To Do → In Progress → Review → Shipped) so bottlenecks stand out immediately.',
          'Decision Logs Over Long Meetings: Record key trade-offs in 3–5 bullet points right after stakeholder conversations.',
          'Demo Early, Iterate Calmly: Showing a clickable prototype in week one uncovers misunderstandings ten times cheaper than discovering them at launch.',
        ],
      },
    ],
  },
  {
    slug: 'what-empirical-user-testing-taught-us-about-greentrack',
    title: 'What 32 First-Time Users Taught Us About Designing Sustainability Technology',
    category: 'Research & Innovation',
    publishedDate: 'March 2026',
    readTime: '6 min read',
    summary:
      'Reflections from our mixed-methods empirical evaluation of GreenTrack: why clean charts earn high first impressions, yet mental-model clarity decides long-term trust.',
    tags: ['GreenTrack', 'Sustainable HCI', 'Research', 'Product Design'],
    sections: [
      {
        heading: 'Developer Verification Is Not User Comprehension',
        paragraphs: [
          'After winning Hack4Sustainability 2025 with GreenTrack, it would have been easy to assume that a clean dashboard and working Flask/MySQL stack meant the user experience was solved. Running a structured evaluation with N = 32 verified first-time users quickly proved why empirical testing matters.',
          'Participants gave near-ceiling ratings to calculator reliability (M = 4.88 / 5.0) and dashboard clarity (M = 4.84 / 5.0). Yet when we triangulated Likert scores with 128 open-ended written responses, three clear design gaps emerged.',
        ],
      },
      {
        heading: 'Three Design Lessons Beyond the Prototype',
        paragraphs: [
          'The biggest barriers in GreenTrack were conceptual opacity and platform convenience rather than visual bugs:',
        ],
        bullets: [
          'White-Box Calculations Build Trust: 37.5% of users wanted to inspect how transport, diet, and energy inputs translated into kg CO₂ rather than trusting a black-box number.',
          'Clarify Financial Mental Models: Although 65.6% valued the carbon marketplace, 68.8% were unsure whether they were buying voluntary offsets or selling earned credits.',
          'Meet Users on Mobile: 75.0% highlighted that daily sustainability tracking belongs on a phone—making Progressive Web App (PWA) delivery the clearest next engineering step.',
        ],
      },
      {
        heading: 'Staying Rigorous About Research Claims',
        paragraphs: [
          'Equally important was methodological honesty: a single-session evaluation captures first-impression usability and awareness, not proven multi-month emission reduction. Separating initial perception from longitudinal habit change gives future iterations a trustworthy scientific baseline.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-hyperconverged-multicloud-infrastructure-basics',
    title: 'Understanding Hyperconverged Multicloud Infrastructure: Notes from My Nutanix Journey',
    category: 'Infrastructure & Networking',
    publishedDate: 'December 2026',
    readTime: '5 min read',
    summary:
      'A clear primer on how hyperconverged infrastructure (HCI) unifies compute, distributed storage, and virtualization—and why operational simplicity matters in modern data centers.',
    tags: ['Nutanix', 'HCI', 'Private Cloud', 'Data Center'],
    sections: [
      {
        heading: 'Why Traditional Three-Tier Infrastructure Felt Fragmented',
        paragraphs: [
          'Traditional enterprise data centers separated compute servers, storage area networks (SANs), and switching fabrics into distinct silos—each with its own management console, firmware matrix, and scaling bottlenecks. Hyperconverged Infrastructure (HCI) collapses compute and software-defined distributed storage onto standard cluster nodes managed through a unified control plane.',
        ],
      },
      {
        heading: 'Core Concepts Every Infrastructure Learner Should Master',
        paragraphs: [
          'Studying for NCA 7 and NCP-MCI 7 after seeing private cloud operations up close crystallized four foundational ideas:',
        ],
        bullets: [
          'Controller VM (CVM) Architecture: Understanding how storage I/O stays local to the host for performance while synchronously replicating data across nodes for resilience.',
          'Replication Factor & Fault Tolerance: Designing clusters around RF2/RF3 redundancy so single-node maintenance or hardware failure does not interrupt workloads.',
          'Unified Lifecycle Management: Treating hypervisor, firmware, and cluster upgrades as coordinated workflows rather than risky manual weekends.',
          'Hybrid Multicloud Portability: Preparing workloads with clean networking and identity boundaries so private and public cloud environments complement each other.',
        ],
      },
    ],
  },
];
