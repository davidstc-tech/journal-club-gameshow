/* Question bank — Son et al., "Commensal papillomavirus immunity preserves the
   homeostasis of highly mutated normal skin." Cancer Cell 43, 36–48 (Jan 13, 2025).
   doi:10.1016/j.ccell.2024.11.013

   Each question:
     q        question text
     type     'mcq' | 'tf'
     options  array of choices (omit for 'tf')
     answer   index of correct option (tf: 0 = TRUE, 1 = FALSE)
     why      one-line explanation read out at reveal
     cite     where in the paper it lives
     talk     optional discussion prompt for the journal club
*/

const ROUNDS = [
  {
    title: 'Round 1 — The Setup',
    blurb: 'Model system, controls, and why anyone thought to look at viruses',
    seconds: 20,
    questions: [
      {
        q: 'Sun-exposed normal skin is full of oncogenic clonal mutations. What clinical observation motivated this whole study?',
        type: 'mcq',
        options: [
          'Immunosuppression (e.g. organ transplant) causes widespread skin dysplasia and field cancerization',
          'Sunscreen use reduces p53 mutation burden',
          'Antiviral therapy increases skin cancer risk',
          'Mutant clones are absent in young skin'
        ],
        answer: 0,
        why: 'Immunosuppression is the prime culprit in disrupting homeostasis of UV-damaged skin — yet mouse studies showed no immune regulation of mutant clones. That disconnect is the hook.',
        cite: 'Introduction',
        talk: 'Is "transplant patients get field cancerization" strong enough evidence to predict an immune mechanism? What else could explain it?'
      },
      {
        q: 'Why did the authors suspect the commensal VIROME specifically as the missing link?',
        type: 'mcq',
        options: [
          'Specific-pathogen-free (SPF) mice lack commensal eukaryotic viruses',
          'Viruses were detected in all mutant clones',
          'Bacteria cannot infect keratinocytes',
          'HPV vaccines prevent skin cancer'
        ],
        answer: 0,
        why: 'SPF mice have no commensal virome — so the mediator between immune system and mutant epithelium would be invisible in exactly the mouse studies that found nothing.',
        cite: 'Introduction',
        talk: 'How much of mouse immunology is quietly limited by SPF housing?'
      },
      {
        q: 'Which virus was used as the model for human cutaneotropic β-HPVs?',
        type: 'mcq',
        options: ['MmuPV1 (mouse papillomavirus)', 'MPyV (mouse polyomavirus)', 'HPV16', 'MCPyV'],
        answer: 0,
        why: 'MmuPV1 colonizes skin and — like the β/γ-HPVs — lacks E5 expression, so it does not hamper antigen presentation.',
        cite: 'Introduction'
      },
      {
        q: 'What was the control for virus colonization throughout the paper?',
        type: 'mcq',
        options: [
          'Virus-like particles (VLP) of the same virus',
          'PBS vehicle only',
          'UV-inactivated virus',
          'A scrambled-genome virus'
        ],
        answer: 0,
        why: 'VLPs: the capsid without a replicating genome. Same protein exposure, no colonization.',
        cite: 'Results, Fig. 1',
        talk: 'Is VLP the right control? What does it control for, and what does it NOT control for?'
      },
      {
        q: 'What was the "UV skin treatment" protocol?',
        type: 'mcq',
        options: [
          'DMBA once, then UV three times a week for 25 weeks',
          'UV three times a week for 4 weeks',
          'A single acute sunburn dose of UVB',
          'DMBA weekly for 25 weeks, no UV'
        ],
        answer: 0,
        why: 'One DMBA application, then chronic UV 3×/week for 25 weeks — and they studied the NORMAL-APPEARING nonlesional skin.',
        cite: 'Results, Fig. S1A'
      },
      {
        q: 'Mutant p53 clones were measured by p53 immunostaining. Why does that work?',
        type: 'mcq',
        options: [
          'UV-induced mutant p53 protein accumulates in keratinocytes undergoing clonal expansion',
          'p53 antibodies only bind the mutant epitope',
          'Wild-type p53 is never expressed in skin',
          'The stain detects p53 mRNA, not protein'
        ],
        answer: 0,
        why: 'Mutant p53 protein is stabilized and accumulates, so expanded clones light up as discrete patches you can count and measure.',
        cite: 'Results, Fig. S1N',
        talk: 'What are the limits of using p53 IHC as a proxy for clonal genotype?'
      }
    ]
  },

  {
    title: 'Round 2 — Figure Forensics',
    blurb: 'What the mouse data actually showed',
    seconds: 25,
    questions: [
      {
        q: 'What happened to chronic UV-induced epidermal hyperplasia in MmuPV1-colonized skin?',
        type: 'mcq',
        options: [
          'Significantly reduced vs VLP control',
          'Significantly increased vs VLP control',
          'Unchanged',
          'Increased only in hairless mice'
        ],
        answer: 0,
        why: 'Thinner epidermis, with lower Ki67 and keratin 6 — less proliferation, less hyperplasia.',
        cite: 'Fig. 1A–1C'
      },
      {
        q: 'MPyV (mouse POLYOMAvirus) colonization had the same protective effect as MmuPV1.',
        type: 'tf',
        answer: 1,
        why: 'FALSE — and this specificity is the paper\'s best internal control. MPyV did nothing to hyperplasia, Ki67, K6, or mutant clones.',
        cite: 'Fig. 1D–1F, 1K–1N'
      },
      {
        q: 'What explains why MmuPV1 works but MPyV does not?',
        type: 'mcq',
        options: [
          'MmuPV1 DNA/RNA is abundant in the EPIDERMIS; MPyV sits in the dermis',
          'MPyV replicates too fast to be seen by T cells',
          'MPyV is cleared within 48 hours',
          'MPyV does not induce any T cell response'
        ],
        answer: 0,
        why: 'Both viruses were detectable in whole skin, but only MmuPV1 was in the epidermal compartment — where the mutant keratinocytes live. Location is the mechanism.',
        cite: 'Fig. S1T–S1Y',
        talk: 'Does this make the finding about papillomaviruses specifically, or about any virus that happens to live in keratinocytes?'
      },
      {
        q: 'Did MmuPV1 colonization reduce the UV MUTATIONAL LOAD of the skin?',
        type: 'mcq',
        options: [
          'No — similar loads, both dominated by C→T UV-signature mutations',
          'Yes — roughly 50% fewer mutations',
          'Yes, but only in the basal layer',
          'It increased the load via viral integration'
        ],
        answer: 0,
        why: 'Critical negative result: the virus is not protecting against mutagenesis. It acts downstream, on what mutant cells are allowed to do.',
        cite: 'Fig. S1K–S1M'
      },
      {
        q: 'Which property of mutant p53 clones was NOT changed by MmuPV1?',
        type: 'mcq',
        options: [
          'The NUMBER of clones per cm of epidermis',
          'Clone thickness',
          'Clone size',
          'Fraction of keratinocytes that were p53-mutant'
        ],
        answer: 0,
        why: 'Clone number was comparable; thickness and size were significantly reduced. The virus blocks EXPANSION, not initiation.',
        cite: 'Fig. 1G–1J, S1O',
        talk: 'Why is "same number, smaller size" a more interesting result than "fewer clones"?'
      },
      {
        q: 'Which T cell population was enriched specifically INSIDE the mutant p53 clones of MmuPV1-colonized skin?',
        type: 'mcq',
        options: [
          'CD103+CD8+ tissue-resident memory (TRM) cells',
          'CD4+ regulatory T cells',
          'γδ T cells',
          'CD8− T cells'
        ],
        answer: 0,
        why: 'CD103+CD8+ TRM made up the majority of clone-infiltrating CD8s — higher in clones than in adjacent nonclonal epidermis of the same skin.',
        cite: 'Fig. 2A–2C, S3'
      },
      {
        q: 'What was the activation/exhaustion phenotype of the clone-infiltrating CD8+ T cells?',
        type: 'mcq',
        options: [
          'CD137+ activated, with negligible TOX / CD39 / TIM3',
          'Terminally exhausted: TOX+ CD39+ TIM3+',
          'Anergic, CD137-negative',
          'Mixed, with no difference from controls'
        ],
        answer: 0,
        why: 'Activated, not exhausted — CD137+ and essentially free of terminal exhaustion markers. Spatial transcriptomics (Xenium) agreed: TRM + cytotoxicity in MmuPV1, exhaustion in VLP controls.',
        cite: 'Fig. 2D, 2E, S2H–S2Q, S3D–S3E'
      },
      {
        q: 'Depleting CD8+ T cells during UV treatment did what to mutant p53 clones in MmuPV1-colonized skin?',
        type: 'mcq',
        options: [
          'Thickness and size rose back up to VLP-control levels',
          'Clones disappeared entirely',
          'Only clone NUMBER increased',
          'No effect — CD8s were dispensable'
        ],
        answer: 0,
        why: 'Full rescue of the phenotype: no CD8s, no protection. This makes CD8+ T cells necessary, not merely correlated.',
        cite: 'Fig. 2F–2I'
      }
    ]
  },

  {
    title: 'Round 3 — Mechanism',
    blurb: 'How does a T cell tell a mutant keratinocyte from a healthy one?',
    seconds: 25,
    questions: [
      {
        q: 'Standard intraperitoneal anti-CD8 antibody was not used for depletion. Why not?',
        type: 'mcq',
        options: [
          'It failed to deplete TRM cells in the epidermis',
          'It caused lethal cytokine release',
          'It cross-reacted with keratinocytes',
          'It also depleted CD4+ T cells'
        ],
        answer: 0,
        why: 'Naked IP antibody can\'t reach epidermal TRM. They used anti-CD8β conjugated to IRDye 700DX plus near-infrared light — photoimmunotherapy — to actually clear them.',
        cite: 'Fig. S4A–S4B',
        talk: 'Nice methods detail: how many "CD8 cells are dispensable" papers used IP antibody and missed TRM?'
      },
      {
        q: 'In the adoptive transfer experiment, B6 nude mice got CD44+CD8+ memory T cells. Which donors protected against MmuPV1 warts?',
        type: 'mcq',
        options: [
          'Only MmuPV1-experienced donors (MPyV-experienced or PBS → severe warts)',
          'Both MmuPV1- and MPyV-experienced donors',
          'Only MPyV-experienced donors',
          'Neither — nude mice always got warts'
        ],
        answer: 0,
        why: 'Antigen specificity, demonstrated. MmuPV1 E6 peptide–MHC class I dextramer staining confirmed the transferred cells were MmuPV1 antigen-experienced.',
        cite: 'Fig. 3A–3B, S5B'
      },
      {
        q: 'The central mechanistic finding: what does loss of p53 do to papillomavirus in keratinocytes?',
        type: 'mcq',
        options: [
          'Increases MmuPV1 DNA and E1^E4 RNA levels',
          'Silences MmuPV1 completely',
          'Forces MmuPV1 genome integration',
          'Increases MPyV but not MmuPV1'
        ],
        answer: 0,
        why: 'p53KO keratinocytes carry more MmuPV1 DNA and RNA, and the increase PERSISTS across passages (it is lost in WT cells). Consistent with WT p53 actively suppressing HPV replication. MPyV: unaffected.',
        cite: 'Fig. 4A–4D, S6A–S6B'
      },
      {
        q: 'Overexpressing the UV-induced mutant p53R155C in p53KO keratinocytes suppressed the elevated MmuPV1 activity.',
        type: 'tf',
        answer: 1,
        why: 'FALSE — p53R155C did not suppress it. So this is loss of wild-type p53 function, not a gain-of-function property of the mutant protein.',
        cite: 'Fig. 4E–4F'
      },
      {
        q: 'MmuPV1-infected p53KO keratinocytes were injected into mice. What happened?',
        type: 'mcq',
        options: [
          'Rejected in MmuPV1-colonized mice; tumors formed once CD8s were depleted',
          'Formed tumors in every condition',
          'Rejected in all mice regardless of colonization',
          'Formed tumors only in MmuPV1-colonized mice'
        ],
        answer: 0,
        why: 'Rejection required BOTH viral infection of the cells AND prior MmuPV1 immunity in the host — and CD8 depletion restored tumor growth, with massive CD8 infiltrate in the rare escaping tumors.',
        cite: 'Fig. 4G–4L'
      },
      {
        q: 'Besides more viral antigen, what else made mutant p53 clones more visible to T cells?',
        type: 'mcq',
        options: [
          'Upregulated β2-microglobulin and Cxcl10-positive foci within the clones',
          'Loss of MHC class I',
          'PD-L1 upregulation',
          'Increased Treg recruitment'
        ],
        answer: 0,
        why: 'β2M (antigen presentation) was up in clones vs nonclonal skin, and Cxcl10+ epidermal foci localized to clones regardless of infection — a built-in T cell recruitment signal.',
        cite: 'Fig. S6I–S6L'
      },
      {
        q: 'In the acute 96-hour infection experiment, MmuPV1 applied to UV-PROTECTED abdominal skin did what to CD8 recruitment into back-skin mutant clones?',
        type: 'mcq',
        options: [
          'Nothing — no different from VLP controls',
          'Recruited CD8s just as well as back-skin infection',
          'Reduced CD8 infiltration below baseline',
          'Recruited CD4s instead'
        ],
        answer: 0,
        why: 'The effect is LOCAL and antigen-driven: the virus has to be in the same skin as the clone. Systemic immunity alone isn\'t enough.',
        cite: 'Fig. 5A–5C'
      }
    ]
  },

  {
    title: 'Round 4 — Human Translation',
    blurb: 'Does any of this hold up in people?',
    seconds: 25,
    questions: [
      {
        q: 'Which human comparison did they use to test the model?',
        type: 'mcq',
        options: [
          'Age-matched sun-damaged FACIAL vs sun-protected TRUNCAL skin',
          'Young vs elderly facial skin',
          'Melanoma vs normal skin',
          'Vaccinated vs unvaccinated donors'
        ],
        answer: 0,
        why: 'Mutant p53 clones were present in facial skin and absent in truncal skin of the same age group.',
        cite: 'Fig. 6A, S7A–S7B'
      },
      {
        q: 'How was β-HPV activity measured in human skin?',
        type: 'mcq',
        options: [
          'E6 RNA in situ hybridization with probes detecting 25 β-HPV types',
          'Whole-genome sequencing of skin lysates',
          'Serology for β-HPV antibodies',
          'L1 capsid immunohistochemistry'
        ],
        answer: 0,
        why: 'In situ RNA — which lets you count signal PER KERATINOCYTE in intact tissue, rather than pooling DNA from a lysate.',
        cite: 'Fig. 6A–6B, S7C'
      },
      {
        q: 'Sun-damaged facial skin, compared with sun-protected truncal skin, showed:',
        type: 'mcq',
        options: [
          'Higher β-HPV RNA, and more CD3+/CD8+ T cells inside mutant p53 clones',
          'Lower β-HPV RNA and fewer T cells',
          'Higher β-HPV RNA but no T cell difference',
          'No difference in either'
        ],
        answer: 0,
        why: 'The mouse picture, reproduced in humans: more commensal virus activity plus T cells homing specifically to the mutant clones.',
        cite: 'Fig. 6A–6E'
      },
      {
        q: 'In actinic keratoses (AKs) — expanded mutant clones — β-HPV RNA was:',
        type: 'mcq',
        options: [
          'REDUCED compared with adjacent perilesional normal skin',
          'Increased compared with normal skin',
          'Unchanged',
          'Undetectable in both'
        ],
        answer: 0,
        why: 'The twist: losing the virus is how the clone escapes. Fewer CD8+ and CD103+CD8+ TRM infiltrated AK clones too.',
        cite: 'Fig. 7A–7B, S7F–S7H',
        talk: 'Loss of viral antigen as an immune-escape mechanism — is this causal, or could expansion itself dilute the virus?'
      },
      {
        q: 'AKs from IMMUNOSUPPRESSED patients, versus immunocompetent patients, showed:',
        type: 'mcq',
        options: [
          'Higher β-HPV RNA and FEWER epidermal CD8+ T cells',
          'Lower β-HPV RNA and more CD8+ T cells',
          'Higher β-HPV RNA and more CD8+ T cells',
          'No difference'
        ],
        answer: 0,
        why: 'Without T cell pressure there is no need to lose the virus — so the virus stays. That is the argument that immune evasion is what drives β-HPV loss in immunocompetent AK.',
        cite: 'Fig. 7C–7F'
      },
      {
        q: 'Earlier studies using DNA from skin lysates reported MORE β-HPV in AK. How do the authors explain the discrepancy?',
        type: 'mcq',
        options: [
          'AK contributes far more keratinocyte DNA to the pool, so more infectable cells means more virus detected',
          'Earlier studies used the wrong primers',
          'Earlier studies only sampled immunosuppressed patients',
          'β-HPV DNA degrades in normal skin'
        ],
        answer: 0,
        why: 'A denominator problem. They argue in situ measurement per keratinocyte is the more accurate readout — and note others have also reported reduced β-HPV load in AK.',
        cite: 'Discussion',
        talk: 'Is this a convincing reconciliation, or special pleading? What experiment would settle it?'
      }
    ]
  },

  {
    title: 'Round 5 — Final Virome',
    blurb: 'Wager your points. All of them, if you like.',
    seconds: 45,
    wager: true,
    questions: [
      {
        q: 'Roughly 20% of MmuPV1-infected SKH-1 mice develop persistent warts because they lack viral-reactive CD8+ T cells. What did three weekly intraperitoneal injections of live MmuPV1 achieve?',
        type: 'mcq',
        options: [
          'Acquired immunity and wart clearance in a subgroup, which then had reduced epidermal thickness and smaller mutant p53 clones',
          'Wart clearance in all mice, with no effect on mutant clones',
          'Worse warts and larger mutant clones',
          'No change in immunity'
        ],
        answer: 0,
        why: 'This is the therapeutic proof-of-concept — and it is why the senior author holds a filed patent on T cell-directed anti-cancer vaccines against commensal viruses.',
        cite: 'Fig. S5D–S5J; Declaration of Interests',
        talk: 'If boosting anti-commensal-HPV immunity prevents field cancerization, what would a first-in-human trial look like? Who would you enroll?'
      }
    ]
  }
];

const PAPER = {
  title: 'Commensal papillomavirus immunity preserves the homeostasis of highly mutated normal skin',
  authors: 'Son, Ha, Xia, … Nazarian, Joh, Demehri',
  journal: 'Cancer Cell 43, 36–48 · January 13, 2025'
};
