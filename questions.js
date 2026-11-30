/* Clue bank — Son et al., "Commensal papillomavirus immunity preserves the
   homeostasis of highly mutated normal skin." Cancer Cell 43, 36–48 (Jan 13, 2025).
   doi:10.1016/j.ccell.2024.11.013

   Five categories, five clues each, ordered easy → hard by value.
   Each clue: q, options[4], answer (index), why, cite, talk (optional).
*/

const CATEGORIES = [
  {
    name: 'Setting the Scene',
    clues: [
      {
        q: 'This clinical observation — that immunosuppressed transplant patients get widespread skin dysplasia and field cancerization — is what the whole study set out to explain.',
        options: [
          'Immunosuppression disrupts the homeostasis of UV-damaged normal skin',
          'Sunscreen reduces p53 mutation burden',
          'Antivirals raise skin cancer risk',
          'Mutant clones are absent in young skin'
        ],
        answer: 0,
        why: 'Immunosuppression is the prime culprit in humans — yet mouse studies had found no immune regulation of mutant clones at all. That disconnect is the hook for the entire paper.',
        cite: 'Introduction',
        talk: 'Is "transplant patients get field cancerization" enough to predict an immune mechanism? What else could explain it?'
      },
      {
        q: 'This mouse virus was chosen to stand in for the human cutaneotropic β-HPVs.',
        options: ['MmuPV1', 'MPyV', 'HPV16', 'MCPyV'],
        answer: 0,
        why: 'Mouse papillomavirus — it colonizes skin and, like β- and γ-HPVs, lacks E5.',
        cite: 'Introduction'
      },
      {
        q: 'Throughout the paper, virus colonization was compared against this control.',
        options: [
          'Virus-like particles (VLP)',
          'PBS vehicle alone',
          'UV-inactivated virus',
          'A scrambled-genome virus'
        ],
        answer: 0,
        why: 'VLPs — the capsid without a replicating genome. Same protein exposure, no colonization.',
        cite: 'Fig. 1',
        talk: 'What does a VLP control for, and what does it NOT control for?'
      },
      {
        q: 'The authors suspected the commensal virome was the missing link for this reason.',
        options: [
          'Specific-pathogen-free mice lack commensal eukaryotic viruses entirely',
          'Viruses had been found in every mutant clone',
          'Bacteria cannot infect keratinocytes',
          'HPV vaccines already prevent skin cancer'
        ],
        answer: 0,
        why: 'SPF housing strips out the virome — so the mediator between immune system and mutant epithelium would be invisible in exactly the mouse studies that found nothing.',
        cite: 'Introduction',
        talk: 'How much of mouse immunology is quietly limited by SPF housing?'
      },
      {
        q: 'Beyond simply colonizing skin, this feature makes MmuPV1 a faithful model of β-HPV — and it is also why skin HPVs are more immunogenic than high-risk mucosal α-HPVs.',
        options: [
          'It lacks E5, which otherwise hampers antigen presentation',
          'It lacks E6, so p53 is never degraded',
          'It integrates into the host genome',
          'It replicates only in the dermis'
        ],
        answer: 0,
        why: 'No E5 means no E5-mediated interference with antigen presentation — the cutaneotropic HPVs are, paradoxically, easier for T cells to see than the oncogenic mucosal ones.',
        cite: 'Introduction'
      }
    ]
  },

  {
    name: 'Mice & Ultraviolet',
    clues: [
      {
        q: 'This was the "UV skin treatment" protocol applied to SKH-1 mice.',
        options: [
          'DMBA once, then UV three times a week for 25 weeks',
          'UV three times a week for 4 weeks',
          'A single acute sunburn dose of UVB',
          'DMBA weekly for 25 weeks, no UV'
        ],
        answer: 0,
        why: 'One DMBA application, then chronic UV for 25 weeks — and crucially they then studied the NORMAL-APPEARING, nonlesional skin.',
        cite: 'Fig. S1A'
      },
      {
        q: 'This is what MmuPV1 colonization did to chronic UV-induced epidermal hyperplasia.',
        options: [
          'Significantly reduced it',
          'Significantly increased it',
          'Left it unchanged',
          'Increased it only in hairless mice'
        ],
        answer: 0,
        why: 'Thinner epidermis, with lower Ki67 and keratin 6 — less proliferation, less hyperplasia. Same held in DNA-repair-deficient XPC knockout mice.',
        cite: 'Fig. 1A–1C, S1H–S1J'
      },
      {
        q: 'Mutant p53 clones were counted by p53 immunostaining. This is why that works.',
        options: [
          'Mutant p53 protein accumulates in clonally expanding keratinocytes',
          'The antibody binds only the mutant epitope',
          'Wild-type p53 is never expressed in skin',
          'The stain detects p53 mRNA rather than protein'
        ],
        answer: 0,
        why: 'Mutant p53 protein is stabilized and accumulates, so expanded clones appear as discrete countable patches.',
        cite: 'Fig. S1N',
        talk: 'What are the limits of p53 IHC as a proxy for clonal genotype?'
      },
      {
        q: 'Of the mutant p53 clone measurements, this one was NOT changed by MmuPV1 colonization.',
        options: [
          'The number of clones per cm of epidermis',
          'Clone thickness',
          'Clone size',
          'The mutant fraction of all keratinocytes'
        ],
        answer: 0,
        why: 'Clone number was comparable; thickness and size were significantly reduced. The virus blocks EXPANSION, not initiation.',
        cite: 'Fig. 1G–1J, S1O',
        talk: 'Why is "same number, smaller clones" a more interesting result than "fewer clones"?'
      },
      {
        q: 'Mouse polyomavirus colonized the skin but protected nothing. This is why.',
        options: [
          'MPyV sits in the dermis; MmuPV1 is abundant in the epidermis',
          'MPyV replicates too fast for T cells to track',
          'MPyV is cleared within 48 hours',
          'MPyV induces no T cell response at all'
        ],
        answer: 0,
        why: 'Both were detectable in whole skin, but only MmuPV1 DNA and RNA were in the epidermal compartment — where the mutant keratinocytes live. Location is the mechanism.',
        cite: 'Fig. 1D–1F, 1K–1N, S1T–S1Y',
        talk: 'Does this make the finding about papillomaviruses specifically, or about any virus that happens to live in keratinocytes?'
      }
    ]
  },

  {
    name: 'Enter the T Cells',
    clues: [
      {
        q: 'This CD8+ T cell population was specifically enriched INSIDE the mutant p53 clones of MmuPV1-colonized skin.',
        options: [
          'CD103+ tissue-resident memory (TRM) cells',
          'CD4+ regulatory T cells',
          'γδ T cells',
          'Circulating naive CD8+ T cells'
        ],
        answer: 0,
        why: 'CD103+CD8+ TRM made up the majority of clone-infiltrating CD8s — higher inside clones than in adjacent nonclonal epidermis of the very same skin.',
        cite: 'Fig. 2A–2C, S3'
      },
      {
        q: 'This was the activation and exhaustion phenotype of those clone-infiltrating CD8+ T cells.',
        options: [
          'CD137+ activated, with negligible TOX, CD39 or TIM3',
          'Terminally exhausted: TOX+ CD39+ TIM3+',
          'Anergic and CD137-negative',
          'Indistinguishable from VLP controls'
        ],
        answer: 0,
        why: 'Activated, not exhausted. Spatial transcriptomics by Xenium agreed — TRM and cytotoxicity programs in MmuPV1 skin, exhaustion markers in the VLP controls.',
        cite: 'Fig. 2D–2E, S2H–S2Q, S3D–S3E'
      },
      {
        q: 'Depleting CD8+ T cells throughout UV treatment had this effect on mutant p53 clones in MmuPV1-colonized skin.',
        options: [
          'Thickness and size climbed back to VLP-control levels',
          'The clones disappeared entirely',
          'Only clone number increased',
          'Nothing — CD8s were dispensable'
        ],
        answer: 0,
        why: 'Complete loss of protection. This is what makes CD8+ T cells necessary rather than merely correlated.',
        cite: 'Fig. 2F–2I'
      },
      {
        q: 'Ordinary intraperitoneal anti-CD8 antibody was rejected for the depletion experiments for this reason.',
        options: [
          'It failed to deplete TRM cells in the epidermis',
          'It caused lethal cytokine release',
          'It cross-reacted with keratinocytes',
          'It also wiped out CD4+ T cells'
        ],
        answer: 0,
        why: 'Naked IP antibody cannot reach epidermal TRM. They used anti-CD8β conjugated to IRDye 700DX plus near-infrared light — photoimmunotherapy — to actually clear them.',
        cite: 'Fig. S4A–S4B',
        talk: 'How many "CD8 cells are dispensable" papers used IP antibody and simply missed the TRM compartment?'
      },
      {
        q: 'Nude mice received CD44+CD8+ memory T cells from various donors. Only these donors prevented MmuPV1 warts.',
        options: [
          'MmuPV1-experienced donors only',
          'Both MmuPV1- and MPyV-experienced donors',
          'MPyV-experienced donors only',
          'None — nude mice always developed warts'
        ],
        answer: 0,
        why: 'Antigen specificity, demonstrated. MPyV-experienced cells or PBS gave a severe wart burden. E6 peptide–MHC class I dextramer staining confirmed the transferred cells were MmuPV1 antigen-experienced.',
        cite: 'Fig. 3A–3B, S5B'
      }
    ]
  },

  {
    name: 'The Mechanism',
    clues: [
      {
        q: 'This is what loss of p53 does to papillomavirus inside a keratinocyte.',
        options: [
          'Raises MmuPV1 DNA and E1^E4 RNA levels',
          'Silences the virus completely',
          'Forces viral genome integration',
          'Raises MPyV but not MmuPV1'
        ],
        answer: 0,
        why: 'More virus, and the increase PERSISTS across passages in p53KO cells while it fades in wild-type. Consistent with wild-type p53 actively suppressing HPV replication. MPyV was unaffected.',
        cite: 'Fig. 4A–4D, S6A–S6B'
      },
      {
        q: 'Overexpressing the UV-induced mutant p53R155C in p53-knockout keratinocytes had this effect on the elevated viral activity.',
        options: [
          'None — it did not suppress it',
          'It fully restored normal viral levels',
          'It doubled viral replication',
          'It killed the cells'
        ],
        answer: 0,
        why: 'So this is loss of wild-type p53 function, not a gain-of-function property of the mutant protein.',
        cite: 'Fig. 4E–4F'
      },
      {
        q: 'MmuPV1-infected p53KO keratinocytes were injected into mice. This is what happened.',
        options: [
          'Rejected in MmuPV1-colonized mice; tumors grew once CD8s were depleted',
          'Formed tumors under every condition',
          'Rejected in all mice regardless of colonization',
          'Formed tumors only in MmuPV1-colonized mice'
        ],
        answer: 0,
        why: 'Rejection needed BOTH viral infection of the cells AND prior MmuPV1 immunity in the host. The rare escaping tumors were drowning in CD8+ T cells.',
        cite: 'Fig. 4G–4L'
      },
      {
        q: 'Besides more viral antigen, these two markers made mutant p53 clones more visible to T cells.',
        options: [
          'β2-microglobulin and Cxcl10',
          'PD-L1 and IDO',
          'FoxP3 and CTLA-4',
          'Keratin 6 and Ki67'
        ],
        answer: 0,
        why: 'β2M (antigen presentation) was up in clones versus nonclonal skin, and Cxcl10+ epidermal foci localized to clones regardless of infection — a built-in T cell recruitment signal.',
        cite: 'Fig. S6I–S6L'
      },
      {
        q: 'In the acute 96-hour experiment, MmuPV1 applied to UV-protected ABDOMINAL skin did this to CD8 recruitment into back-skin mutant clones.',
        options: [
          'Nothing — no different from VLP controls',
          'Recruited CD8s just as well as back-skin infection',
          'Suppressed CD8 infiltration below baseline',
          'Recruited CD4s instead'
        ],
        answer: 0,
        why: 'The effect is LOCAL and antigen-driven — the virus has to be in the same skin as the clone. Systemic immunity alone is not enough.',
        cite: 'Fig. 5A–5C'
      }
    ]
  },

  {
    name: 'Back to Humans',
    clues: [
      {
        q: 'This was the human tissue comparison used to test the model.',
        options: [
          'Age-matched sun-damaged facial vs sun-protected truncal skin',
          'Young vs elderly facial skin',
          'Melanoma vs normal skin',
          'Vaccinated vs unvaccinated donors'
        ],
        answer: 0,
        why: 'Mutant p53 clones were present in facial skin and absent from truncal skin in the same age group.',
        cite: 'Fig. 6A, S7A–S7B'
      },
      {
        q: 'β-HPV activity in human skin was measured this way.',
        options: [
          'E6 RNA in situ hybridization against 25 β-HPV types',
          'Whole-genome sequencing of skin lysates',
          'Serology for β-HPV antibodies',
          'L1 capsid immunohistochemistry'
        ],
        answer: 0,
        why: 'In situ RNA — which lets you count signal PER KERATINOCYTE in intact tissue instead of pooling DNA from a lysate.',
        cite: 'Fig. 6A–6B, S7C'
      },
      {
        q: 'Compared with sun-protected truncal skin, sun-damaged facial skin showed this.',
        options: [
          'More β-HPV RNA and more T cells inside mutant p53 clones',
          'Less β-HPV RNA and fewer T cells',
          'More β-HPV RNA but no T cell difference',
          'No difference in either'
        ],
        answer: 0,
        why: 'The mouse picture reproduced in humans: more commensal virus activity, plus T cells homing specifically to the mutant clones.',
        cite: 'Fig. 6A–6E'
      },
      {
        q: 'In actinic keratoses — expanded mutant clones — β-HPV RNA did this relative to adjacent normal skin.',
        options: [
          'Went DOWN',
          'Went up',
          'Stayed the same',
          'Was undetectable in both'
        ],
        answer: 0,
        why: 'The twist of the paper: losing the commensal virus is how the clone escapes. AK clones also had fewer infiltrating CD8+ and CD103+CD8+ TRM cells.',
        cite: 'Fig. 7A–7B, S7F–S7H',
        talk: 'Is viral-antigen loss causal here, or could clonal expansion itself simply dilute the virus?'
      },
      {
        q: 'Older studies using DNA from skin lysates reported MORE β-HPV in AK. The authors explain the contradiction this way.',
        options: [
          'AK contributes far more keratinocyte DNA to the pool, so more infectable cells means more virus detected',
          'The older studies used the wrong primers',
          'The older studies sampled only immunosuppressed patients',
          'β-HPV DNA degrades faster in normal skin'
        ],
        answer: 0,
        why: 'A denominator problem. Their argument: in situ measurement per keratinocyte is the more accurate readout — and others have also reported reduced β-HPV load in AK. Supporting this, AKs from immunosuppressed patients had MORE β-HPV and FEWER CD8s.',
        cite: 'Discussion; Fig. 7C–7F',
        talk: 'Convincing reconciliation, or special pleading? What experiment would actually settle it?'
      }
    ]
  }
];

const FINAL = {
  category: 'Therapeutic Implications',
  q: 'Roughly 20% of MmuPV1-infected SKH-1 mice develop persistent warts because they lack virus-reactive CD8+ T cells. Three weekly intraperitoneal injections of live MmuPV1 achieved this.',
  options: [
    'Acquired immunity and wart clearance in a subgroup, which then showed reduced epidermal thickness and smaller mutant p53 clones',
    'Wart clearance in all mice, with no effect on mutant clones',
    'Worse warts and larger mutant clones',
    'No change in immunity or in clone size'
  ],
  answer: 0,
  why: 'This is the therapeutic proof-of-concept — boosting anti-commensal-HPV immunity protected the mutated skin. It is also why the senior author holds a filed patent on T cell-directed anti-cancer vaccines against commensal viruses.',
  cite: 'Fig. S5D–S5J; Declaration of Interests',
  talk: 'If boosting anti-commensal-HPV immunity prevents field cancerization, what would a first-in-human trial look like — and who would you enroll?'
};

const VALUES = [200, 400, 600, 800, 1000];

const PAPER = {
  title: 'Commensal papillomavirus immunity preserves the homeostasis of highly mutated normal skin',
  authors: 'Son, Ha, Xia, … Nazarian, Joh, Demehri',
  journal: 'Cancer Cell 43, 36–48 · January 13, 2025'
};
