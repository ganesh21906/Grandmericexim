import Image from "next/image";
import { Mail, Phone, Users } from "lucide-react";

interface TeamMemberItem {
  id: string;
  name: string;
  designation: string;
  bio: string;
  teamGroup: string;
  email: string | null;
  phone: string | null;
  photoUrl: string | null;
  showPublicEmail: boolean;
  showPublicPhone: boolean;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function TeamCard({ member }: { member: TeamMemberItem }) {
  const showEmail = member.showPublicEmail && member.email;
  const showPhone = member.showPublicPhone && member.phone;

  return (
    <article className="flex flex-col sm:flex-row gap-5 rounded-xl border border-slate-200 bg-white p-6 hover:border-[#0B1B2B]/30 transition-colors">
      <div className="shrink-0">
        {member.photoUrl ? (
          <div className="relative h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            <Image
              src={member.photoUrl}
              alt={member.name}
              fill
              sizes="96px"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            aria-label={`${member.name} initials`}
            className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-lg border border-slate-200 bg-[#0B1B2B] text-white font-serif text-xl sm:text-2xl font-semibold tracking-wider"
          >
            {getInitials(member.name)}
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 space-y-2">
        <div>
          <h3 className="text-lg font-semibold text-[#0B1B2B]">
            {member.name}
          </h3>
          <p className="text-xs sm:text-sm font-medium text-amber-800">
            {member.designation}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-slate-600">{member.bio}</p>

        {(showEmail || showPhone) && (
          <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-600">
            {showEmail && (
              <a
                href={`mailto:${member.email}`}
                className="inline-flex items-center gap-1.5 text-[#0B1B2B] hover:underline"
              >
                <Mail className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                <span>{member.email}</span>
              </a>
            )}
            {showPhone && (
              <a
                href={`tel:${member.phone?.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 text-[#0B1B2B] hover:underline"
              >
                <Phone className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                <span>{member.phone}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function OurTeamSection({ members }: { members: TeamMemberItem[] }) {
  const leadership = members.filter((m) => m.teamGroup === "LEADERSHIP");
  const operational = members.filter((m) => m.teamGroup !== "LEADERSHIP");

  if (members.length === 0) return null;

  return (
    <section className="py-16">
      <div className="corporate-container space-y-12">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Our Team</span>
          </div>
          <h2 className="font-serif fluid-h2 font-semibold text-[#0B1B2B]">
            Leadership &amp; Operational Coordination
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            For general trade enquiries, quotations, and partnerships, please
            use our primary company email and business contact numbers.
          </p>
        </div>

        {leadership.length > 0 && (
          <div className="space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 border-b border-slate-200 pb-2">
              Leadership
            </h3>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {leadership.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        )}

        {operational.length > 0 && (
          <div className="space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 border-b border-slate-200 pb-2">
              Operational Team
            </h3>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {operational.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
