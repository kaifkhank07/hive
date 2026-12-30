import Eyebrow from "@/components/utils/Eyebrow";
import Description from "@/components/utils/Description";
import ScrollReveal from "@/components/animation/ScrollReveal";

interface TermClause {
  code?: string;
  title?: string;
  text: string;
  bullets?: string[];
  notes?: string[];
}

interface TermSection {
  number: string;
  title: string;
  clauses: TermClause[];
}

const TERM_SECTIONS: TermSection[] = [
  {
    number: "1",
    title: "RESIDENT ACCOMMODATION SERVICES & FACILITY DETAILS",
    clauses: [
      {
        code: "1.1",
        text: "This Application Form read with the Standard Terms and Conditions constitutes the contract on a license basis between COLSTAY PVT LTD and the Residents, whereby COLSTAY PVT LTD agrees to provide long-term residential accommodation services to the Resident at the Facility for the Contract Period as per the terms hereof, and the Resident agrees to accept subject to the terms hereof",
      },
      {
        code: "1.2",
        text: "Facility Address is as set out in Schedule I hereto.",
      },
    ],
  },
  {
    number: "2",
    title: "FACILITY ADMISSION & CHARGES POLICY",
    clauses: [
      {
        code: "2.1.",
        text: "Admission to the Facility is provisional it is subject to payment of Facility Charges as per the admission form hereto",
      },
      {
        code: "2.2.",
        text: "Accommodation services at the Facility are available only on a ‘First-Come-First-Serve’ and ‘Subject to Availability’ basis, COLSTAY PVT LTD reserves the RIGHT OF ADMISSION.",
      },
      {
        code: "2.3.",
        text: "Seat in the Facility is not guaranteed until the Resident has not completed all enrollment requirements on or before the Cut-Off Date as stated in the Enrollment Form.",
      },
      {
        code: "2.4.",
        title: "Facility Charges.",
        text: "Residents shall pay facility fee in the manner provided in the admission form, along with an interest-free refundable deposit if any, in advance at the time of admission.All the residents are requested to pay their rent on the due date. In case of failure to do the same, the management will hold the right to decide the continuation of the tenancy of the residents.",
        notes: [
          "Please note that rental payments should only be made to the company account.",
        ],
        bullets: [
          "No payments will be accepted in any personal account.",
          "Cash or cheque payments are strictly prohibited.",
        ],
      },
      {
        text: "Ensure all transactions are done directly to the official company account to avoid any issues",
        notes: [
          "The company does not take any responsibility of payments done in any other account except the company account.",
        ],
      },
      {
        code: "2.5.",
        title: "Refundable Security Deposit.",
        text: "An Interest-free Refundable Security Deposit shall be charged at the time of admission from which any deductions towards the Resident’s liability shall be made. Security Deposit shall stand fortified without any further notice in case the Resident- (i) does not complete all enrollment requirements, including payment of Facility fees, submission of documents, consent and declaration forms, etc. on or before the Cut-Off Date; or (ii) Resident vacates or abandons the Facility in the middle of tenure. Such refundable Security Deposit shall be returned (subject to deductions) at the time of due completion of the Contrast Period. In case any resident is asked to vacate the premises due to any malpractice or rent delay, the Security Deposit will not be refunded. Security refund will be 30 Days from the date of leaving the property.",
      },
      {
        code: "2.6.",
        title: "Refund Policy.",
        text: "In case the Facility is rendered un-operational owing to any regulatory, legal, structural or similar issues or for any reasons whatsoever, Facility Management shall refund the Facility Charges for the unexpected period of leave and license. However no refunds shall be processed pertaining to closure of colleges or institutes due to outburst of COVID and the students are bound to pay the rent for such period. Any default in the payment of rent during the said period shall lead to cancellation of the contract and forfeiture of the security deposit.",
      },
    ],
  },
  {
    number: "3",
    title: "ADMISSION RULES",
    clauses: [
      {
        code: "3.1.",
        title: "Duration of Stay-",
        text: "Duration of Stay depends upon the Academic Year of the Student.",
      },
      {
        code: "3.2.",
        title: "Room Allotment.",
        text: "Upon payment of Facility Charges, a room shall be allotted to the Resident on a leave license basis. Residents shall not interchange his/her room with another Resident or shift into vacant room/bed without prior written permission from the Facility Management has the right to shift any Resident from his/her room in the Facility.",
      },
      {
        code: "3.3.",
        title: "No Creation of Tenancy.",
        text: "No right in the nature of tenancy or any other like right is created by occupation or use of Facility premises and property. A Resident is merely permitted to temporarily stay in the Facility, subject to terms and conditions and continued compliance thereof.",
      },
      {
        code: "3.4.",
        title: "Safety and Personal Belonging.",
        text: "The Facility Management shall provide keys to the allotted room to the respective Resident. The Resident is personally responsible for the safety of all valuables and these should be kept in the cupboard under lock and key. Residents should not leave mobile, ornaments and other valuables ungraded. The Resident will not change lock and key without permission of Facility Management to guard against loss of keys.",
      },
      {
        code: "3.5.",
        title: "Furniture & Fixtures.",
        text: "The Resident shall not bring any extra furniture or other fixtures to the room. All furniture and fixtures in the rooms allotted to Residents must be cared for properly. The Resident will be required to pay the original cost if any item is found damaged or missing from their rooms due to careless/negligent handling. The Resident will also be required to pay the charges for the repair of any item that is found to have been willfully damaged or has been damaged on account of misuse or unfair wear and tear. The Resident is prohibited from interchanging any furniture/fixture from one point/location in the Facility to another. Besides a penal recovery as imposed by the Facility assets in common areas/corridors will be recovered from all Residents of the flank/wing involved,",
      },
      {
        code: "3.6.",
        title: "Electricity Restrictions.",
        text: "Electric appliances shall not be permitted in the room, defiance of which shall enable the Facility Management to confiscate the gadget forthwith. The lights in the bathroom and geyser should be used only as and when necessary and shall be switched off when the bathroom is not in use. While leaving the room, the Resident should take care to switch off the lights, air-conditioner, and fans without fail. In case of default on this account, a reasonable fine per default occasion will be imposed by the Facility Management.",
      },
      {
        code: "3.7.",
        title: "Room Checking.",
        text: "The Facility Management / any other Officials of the Facility along with Security Guards may at their discretion inspect/check any room or Residents' belongings in the presence of Residents living there at any time of the day or night.",
      },
      {
        code: "3.8.",
        title: "Storage of Baggage during Vacation.",
        text: "During the vacation, belongings should be kept in the cupboard under a lock. However, the Resident may avail common storage facility or limited quantity. One month before the vacation period starts, the Resident must inform the Facility Management about the Resident’s official vacation period. On completion of the Contract Period (unless renewed subject to mutual consent in writing), he/she should take all his/her belongings with him/her belongings with him/her. The Resident will only be allowed to store the belongings if he/she agrees to continue the next term/year.",
      },
      {
        code: "3.9.",
        title: "Identity Card.",
        text: "The Resident will always carry their identity cards provided to them by the Facility with them when moving out of the Facility with them when moving out of the Facility can be contacted and informed. Residents should co-operate with security personnel for verification and checking of Identity Cards. The name of Resident’s not carrying an identity card with him/her will be reported to the Facility Management for action.",
      },
    ],
  },
  {
    number: "4",
    title: "SPECIALLY ABLED DISCLOSURE",
    clauses: [
      {
        code: "4.1.",
        text: "The Resident confirms at the time of signing this Application Form, he/she has made full disclosure in case the Applicant is specially-abled or has conditions or infirmities that require medical attention so that Facility Management can understand the Applicant’s requirements better and guide the Applicant, Non-disclosure or inaccuracy may avoid this contrast and any Facility Charges paid or Security Deposit paid shall stand fortified.",
      },
    ],
  },
  {
    number: "5",
    title: "ATTENDANCE, FACILITY TIMINGS, LEAVE, AND VISITORS",
    clauses: [
      {
        code: "5.1.",
        title: "Attendance Register.",
        text: "Attendance is taken by the Facility Management between 10:00 pm and 10:30 pm overnight. Each Resident has to personally sign the attendance register/biometric attendance record every day between 10:00 pm and 10:30 pm (and 11:30 om on Sundays/Holidays). After such prescribed time, the Resident is not allowed to go out of the Facility. Going out of the Facility will lead to disciplinary action without Parent/Guardian Permission.",
      },
      {
        code: "5.2.",
        title: "Returning to Facility.",
        text: "The Resident shall return to the Facility before the cut-off timings as stated in Schedule I hereto. 11:00 pm (11:30 pm on Saturday/Sunday/Holidays) after which gates will be closed. The gates will reopen at the timings stated in Schedule I hereto. Late comers will have to make an entry in the register kept at the gate, which will be informed to his/her Institute, parents, and local guardians. Three late coming entries will lead to the cancellation of permission to stay in the Facility and the fee will be refunded. The same shall be informed to his/her parents and local guardians.",
      },
      {
        code: "5.3",
        title: "Celebration of Festivals and Birthdays,",
        text: "Residents shall take prior permission from the Facility Management for celebrating any festivals and birthdays. Birthday celebration should be done at a common place for one to two hours preferably before out of time. There should not be any kind of discomfort to other Residents. No outside guest or interference of any kind will be allowed.",
      },
      {
        code: "5.4.1.",
        text: "When permitted in writing by the Facility Management and duly accorded by parents.",
      },
      {
        code: "5.4.2.",
        text: "On holidays with written consent from parents/local guardian.",
      },
      {
        code: "5.4.3.",
        text: "Once night out permission is accorded; Residents will be permitted to report only after 6:00 am in the morning. However, in case of a medical emergency, residents can contact the Facility Management directly.",
      },
      {
        code: "5.5.",
        title: "Visitors/Parents/Guardian.",
        text: "Visitors/Parents are allowed to visit a Resident only in the common area. No resident should take any visitor including his/her parents to the room. Personal servants/domestic helpers are not allowed inside the rooms. The parents should give the undertaking to cooperate with the authority and should be available on call. A visitor of any Resident who disturbs the peace and dignity of the Facility or contravenes any of its rules and regulations shall be denied any further right to visit the Facility or contravene any rules and regulations shall be denied any further right to visit the Facility and immediately be asked to leave the Facility.",
      },
      {
        code: "5.6.",
        title: "Local Guardian.",
        text: "The Resident will register the details of the local guardian duly authenticated by the parents. A copy of Facility rules will be signed by the local guardian.",
      },
      {
        code: "5.7.",
        title: "Medical Treatment.",
        text: "Residents with medical insurance shall share details of their insurance policy with the Facility. The Facility provides First Aid to residents. Any Resident who is not well will immediately report to the Facility Management to avail treatment in nature of FIRST AID. In case of a medical emergency, the Resident will be shifted/referred to the hospital, and of which full costs will be borne by the guardians of the Resident.",
      },
    ],
  },
  {
    number: "6",
    title: "MESS AND DINING FACILITY",
    clauses: [
      {
        code: "6.1.",
        title: "Inspection.",
        text: "Facility Management shall decide the menu, check food quality from time to time, maintain a record of such inspections, and give feedback for improvement of food quality and other aspects of mess and dining.",
      },
      {
        code: "6.2.",
        title: "Serving of Food.",
        text: "Food shall only be served in the Facility mess as per timing decided by the Facility Management. Residents will not be permitted to take food outside the mess nor can they take any mess utensils such as plates, spoons, tumblers, etc, to their rooms. If any Resident is found in violation of this rule, he/she will be charged with a penalty as decided by the Facility Management. Food can be served to the Resident who suffers from such ailment which prohibits him/her from going/visiting the mess.",
      },
      {
        code: "6.3.",
        title: "Wastage of Food.",
        text: "Only members of the mess are permitted to dine in the mess. Outside food/dabbas are strictly forbidden in the Mess. Members are expected to inform their absence/dining out or night out to the Mess Supervisor well in advance, to avoid wastage of food. After eating food, diners shall leave the cup, plates, waste food, etc. in the designated bins",
      },
      {
        code: "6.4.",
        title: "Sick Diet.",
        text: "Subject to availability, if any diner is ill and requires a sick diet(e.g. light/Oil-less food) he/she can request the Facility Management to arrange for the same at the Mess.",
      },
      {
        code: "6.5.",
        title: "Guests.",
        text: "Guests are not allowed in the mess only with the prior permission of the facility Management and on payment of a charge applicable.",
      },
    ],
  },
  {
    number: "8",
    title: "CIVIL REPAIRS",
    clauses: [
      {
        code: "8.1.1.",
        text: "The Resident should bring to the notice of the facility Administration all routine maintenance works (Civil, Carpentry, and Electrical), to be carried out in their rooms.",
      },
      {
        code: "8.1.2.",
        text: "Residents should co-operate in carrying out maintenance work and vacate their rooms completely when the Facility Management requires the rooms for this purpose. On such occasions, the management will try to provide accommodation. If any maintenance work is to be carried out when the room is under occupation. It is the occupants' responsibility to make the room available for the same.",
      },
      {
        code: "8.2.",
        title: "Reporting of undesirable activity.",
        text: "Residents are duty-bound to report to the Facility in-charge/ Facility Management in case they notice any unwanted incident or undesirable activity going on in the Facility or on the campus",
      },
    ],
  },
  {
    number: "9",
    title: "STRICTLY PROHIBITED ACTIVITIES",
    clauses: [
      {
        code: "9.1.",
        title: "Ragging.",
        text: "Ragging in any form whatsoever is strictly BANNED. It is a cognizable offense and violation will invite action as per the law of the kand, in addition to expulsion from the Facility. Being a silent spectator and not reporting/stopping others indulging in ragging is also an offense and will invite similar disciplinary action. Accepting/undergoing ragging and not reporting this is also an offense. Residents should report any such incident immediately to the Facility Management.",
      },
      {
        code: "9.2.",
        title: "Alcohol/Drugs/Smoking.",
        text: "Residents shall not bring, store, possess, consume and/or drink any alcohol/intoxicating drink, drug, or substance of any kind whatsoever and/or smoke in the room and/or any part of premises. The same shall apply to visitors also. An occurrence of such behavior shall invite strict disciplinary action leading to expulsion from the Facility, and action as per law of land.",
      },
      {
        code: "9.3.",
        title: "Gambling.",
        text: "No gambling of any kind whatsoever shall be allowed on the premises of the Facility. Any violation of the Rule violation will invite action as per law of the land, in addition to expulsion from the Facility.",
      },
      {
        code: "9.4.",
        title: "Misuse of Internet and Online Social Media.",
        text: "Any act of uploading derogatory remarks or images ridiculing a person in the eyes of others against the Facility or any other person or organization will invite disciplinary action. The Resident should strictly refrain from indulging in any act of violating the code of internet use.",
      },
      {
        code: "9.5.",
        title: "Political or Communal Activity.",
        text: "The Resident shall not indulge in any political or communal activity which is detrimental to the law and order and/or against the Government. Residents shall not carry on any propaganda or publicity of any nature whatsoever in respect of any political or communal matters.",
      },
      {
        code: "9.6.",
        title: "Information to the Media.",
        text: "Residents shall take the prior written permission of the Facility Management before giving information or interview regarding the Facility to any member of the Press, Print Media, Radio, Television, or any other media or before making any speech containing any information regarding The Facility.",
      },
      {
        code: "9.7.",
        title: "Assault.",
        text: "Any kind of physical assault is forbidden in the Facility with other Residents/staff. Any residents involved in any such physical assault will be liable to disciplinary action as deemed fit by the Facility Management.",
      },
      {
        code: "9.8.",
        title: "Firearms.",
        text: "Any type of firearms, ammunition, explosives and inflammable goods on the premises of the Facility is strictly prohibited. Violation of the rule will be expulsion from the Facility.",
      },
      {
        code: "9.9",
        title: "Pets.",
        text: "Residents shall not bring any/or keep any pets on the premises including fish, cats, dogs, and so on. The Resident should desist from pampering stray dogs by offering food, petting them, etc.",
      },
    ],
  },
  {
    number: "10",
    title: "VIOLATION OF FACILITY RULES",
    clauses: [
      {
        code: "10.1.",
        title: "Disciplinary Actions.",
        text: "In addition to penalties, punishment, and fines provided in these Rules. Disciplinary action as per the Facility Rules shall be taken against the Resident violating these Facility Rules and Regulations.",
      },
      {
        code: "10.2.",
        title: "Recovery of Damage/Losses to Property.",
        text: "If any common property is lost/damaged/disfigured, the loss will be recovered from Residents, in equal share, who are responsible for the damage or loss or in general use of that property. In case the damage/loss cannot be pinpointed to the Resident(s), then a collectively fine to recover the loss will be levied by the Facility Management.",
      },
      {
        code: "10.3.",
        title: "Expulsion from Facility.",
        text: "The Facility Management reserves the right to terminate the temporary occupancy of the Resident for any willful disobedience or defiance of authority, non-observance of facility rules, causing damage to person or property, or including in anti-social, anti-national, or undesirable activities. In such cases, the deposit shall be fortified, and the Facility fee will NOT be refunded. Residents recommended for expulsion from the respective Institutes, will also be expelled from the Facility and the Facility fee will not be refunded.",
      },
    ],
  },
  {
    number: "11",
    title: "LIMITATION OF LIABILITY",
    clauses: [
      {
        code: "11.1",
        text: "Nothing in this clause shall operate to limit or exclude the Facility’s liability for death or personal injury resulting from the negligence of the Facility or its directors, officers, employees, agents, or subcontractors.",
      },
      {
        code: "11.2.",
        text: "Subject to the above clause but notwithstanding any other provisions of this Agreement, neither Party will be liable under the agreement (whether or not those losses a=were within, tort or otherwise) for any special, indirect, or consequential losses (whether or not those losses were within the contemplation of the Parties at the date of this Agreement) suffered or incurred by the other Party.",
      },
      {
        code: "11.3.",
        text: "Notwithstanding anything to the contrary, the total aggregate liability (whether incorrect, tort or otherwise) of the Facility shall not exceed the Facility Charges collected from the Resident.",
      },
    ],
  },
  {
    number: "12",
    title: "FORCE MAJEURE",
    clauses: [
      {
        code: "12.1.",
        text: "Facility shall not be responsible for any events and circumstances beyond its reasonable control namely, due to any acts of God, natural calamity, storm, earthquake or irresistible force, or any other similar unavoidable reason(“Force Majeure” events) and any defaults in respect thereof shall not be attributable the Facility.",
      },
      {
        code: "12.2.",
        text: "If the Force Majeure event persists for a period of 30 days, the Facility has the right to terminate this Agreement, by giving written notice and refunding the Facility Charges including the Security Deposit for the unexpired period. Please note the above section is not applicable to shut down due to COVID.",
      },
    ],
  },
  {
    number: "13",
    title: "SUGGESTION BOX/REGISTER",
    clauses: [
      {
        code: "13.1.",
        text: "Suggestions and complaints should be either deposited in the Suggestion Box or entered in the Suggestion Register kept on the Facility premises. Suggestion forms will also be available in the Facility.",
      },
    ],
  },
  {
    number: "14",
    title: "GOVERNING LAW AND DISPUTE RESOLUTION",
    clauses: [
      {
        code: "14.1.",
        text: "This Agreement shall be governed by and constructed under the laws of India, without regard to the conflicts of law provisions thereof and the courts at the National Capital Territory of Delhi shall have exclusive jurisdiction.",
      },
      {
        code: "14.2.",
        text: "Any dispute, controversy, or claims arising out of this Agreement or breach, termination, or invalidity thereof, between the Party to arbitration within thirty(30) days of the failure of negotiations.",
      },
      {
        code: "14.3",
        text: "The arbitration shall be held in Delhi and shall be conducted in accordance with the Arbitration and Conciliation Act, 1996 by a one-member arbitration panel. The arbitration proceedings shall be conducted in the English language and the arbitration award shall be final and binding on both Parties.",
      },
    ],
  },
];

export default function TermsContent() {
  return (
    <section className="w-full py-6 sm:py-8 lg:py-14">
      <div className="mx-auto max-w-(--container-width) px-4 sm:px-6 lg:px-10">
        {/* Hero Header */}
        <ScrollReveal
          stagger={0.08}
          delay={0.2}
          className="rounded-3xl border border-beige bg-cream/60 p-6 sm:p-10 lg:p-12"
        >
          <Eyebrow text="Legal & Resident Policy" />
          <h1 className="mt-3 font-unbounded text-3xl font-bold tracking-tight text-dark-brown sm:text-4xl lg:text-5xl">
            Terms &amp; Conditions
          </h1>
          <Description
            text="Standard Terms and Conditions governing long-term residential accommodation services provided by COLSTAY PVT LTD."
            className="mt-4 max-w-3xl"
          />
        </ScrollReveal>

        {/* Main Content Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Quick Navigation Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="rounded-2xl border border-beige bg-white p-5 lg:sticky lg:top-24">
              <ScrollReveal delay={0.1}>
                <p className="text-xs font-bold uppercase tracking-widest text-[#8A5A00]">
                  Sections
                </p>
                <nav aria-label="Terms sections" className="mt-4 space-y-1.5">
                  {TERM_SECTIONS.map((section) => (
                    <a
                      key={section.number}
                      href={`#term-section-${section.number}`}
                      className="flex items-start gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-brown transition-colors hover:bg-cream hover:text-dark-brown"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cream text-[11px] font-bold text-dark-brown">
                        {section.number}
                      </span>
                      <span className="leading-snug">{section.title}</span>
                    </a>
                  ))}
                </nav>
              </ScrollReveal>
            </div>
          </aside>

          {/* Sections Content */}
          <div className="space-y-6 lg:col-span-8 xl:col-span-9">
            {TERM_SECTIONS.map((section) => (
              <ScrollReveal key={section.number}>
                <article
                  id={`term-section-${section.number}`}
                  className="scroll-mt-24 rounded-2xl border border-beige bg-white p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3 border-b border-beige/70 pb-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-yellow font-unbounded text-sm font-bold text-dark-brown">
                      {section.number}
                    </span>
                    <h2 className="font-unbounded text-base font-bold text-dark-brown sm:text-lg">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-5 space-y-4">
                    {section.clauses.map((clause, idx) => (
                      <div
                        key={`${section.number}-${clause.code ?? idx}`}
                        className="text-sm leading-relaxed text-brown sm:text-[15px]"
                      >
                        <p>
                          {clause.code && (
                            <span className="mr-1.5 font-semibold text-dark-brown">
                              {clause.code}
                            </span>
                          )}
                          {clause.title && (
                            <span className="mr-1.5 font-semibold text-dark-brown">
                              {clause.title}
                            </span>
                          )}
                          <span>{clause.text}</span>
                        </p>

                        {clause.notes?.map((note, noteIdx) => (
                          <p
                            key={noteIdx}
                            className="mt-2 font-medium text-dark-brown"
                          >
                            {note}
                          </p>
                        ))}

                        {clause.bullets && clause.bullets.length > 0 && (
                          <ul className="mt-2.5 space-y-1.5 rounded-xl border border-beige/80 bg-cream/40 p-4">
                            {clause.bullets.map((bullet, bulletIdx) => (
                              <li
                                key={bulletIdx}
                                className="flex items-start gap-2.5 text-sm font-medium text-dark-brown"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}

            {/* Closing Declaration & Minimum Stay Notice */}
            <ScrollReveal>
              <div className="rounded-2xl border border-yellow/60 bg-cream/70 p-6 sm:p-8">
                <p className="text-sm font-semibold leading-relaxed text-dark-brown sm:text-base">
                  I/We have read the above terms and conditions and agree,
                  acknowledge, and affirm that the Resident has been admitted to
                  the Facility strictly upon acceptance of terms and conditions as
                  stated above.
                </p>
                <p className="mt-3 rounded-xl border border-beige bg-white/80 px-4 py-3 text-sm font-medium leading-relaxed text-dark-brown">
                  Please note that the minimum length of stay should be 12
                  months, If the stay duration is amended to shorten the length of
                  stay by 12 months then the entire security deposit will be
                  fortified.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
