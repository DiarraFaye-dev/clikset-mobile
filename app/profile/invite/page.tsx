"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, Link2 } from "lucide-react";
import { CURRENT_USER_PHONE_E164 } from "@/lib/constants/currentUser";
import { useToast } from "@/hooks/useToast";
import { Toast } from "@/components/Toast";
import { safeBottom, safeTop } from "@/lib/safe-area";

const INVITE_CODE_SUFFIX = CURRENT_USER_PHONE_E164.slice(-4);
const INVITE_CODE = `CLIK-${INVITE_CODE_SUFFIX}`;
const INVITE_LINK = `https://clikset.sn/invite/${INVITE_CODE_SUFFIX}`;
const INVITE_LINK_DISPLAY = `app.clikset.sn/invite/${INVITE_CODE_SUFFIX}`;

const SHARE_MESSAGE = `Salut ! Je réserve mes lavages auto avec ClikSet, c'est rapide et sans file d'attente. Rejoins-moi avec mon code ${INVITE_CODE} : ${INVITE_LINK}`;

function WhatsAppIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 22 22" fill="none">
      <path
        d="M0.0912403 10.8649C0.0906434 12.7799 0.59093 14.6493 1.54205 16.2971L0 21.9273L5.76187 20.4165C7.34945 21.2821 9.13691 21.7385 10.9557 21.7392H10.9604C16.9506 21.7392 21.8269 16.8644 21.8295 10.8736C21.8305 7.97031 20.7008 5.24018 18.6488 3.18642C16.5966 1.13291 13.8679 0.0011938 10.9604 0C4.96927 0 0.0936279 4.87411 0.0912403 10.8649Z"
        fill="url(#whatsapp-gradient)"
      />
      <path
        d="M8.24386 6.32269C8.0404 5.8705 7.82629 5.86137 7.63281 5.85344C7.47437 5.84662 7.29326 5.84713 7.11231 5.84713C6.93119 5.84713 6.63692 5.91526 6.38819 6.18685C6.13919 6.4587 5.43758 7.11563 5.43758 8.45174C5.43758 9.78786 6.41078 11.0792 6.54645 11.2606C6.68229 11.4416 8.42523 14.2713 11.1856 15.3598C13.4798 16.2645 13.9466 16.0845 14.4445 16.0392C14.9425 15.994 16.0514 15.3824 16.2776 14.7483C16.504 14.1142 16.504 13.5707 16.4361 13.4571C16.3683 13.3439 16.1871 13.276 15.9155 13.1402C15.644 13.0045 14.3087 12.3474 14.0598 12.2567C13.8108 12.1662 13.6298 12.121 13.4487 12.3929C13.2675 12.6644 12.7475 13.276 12.5889 13.4571C12.4306 13.6386 12.2721 13.6612 12.0006 13.5254C11.7288 13.3891 10.8542 13.1027 9.81652 12.1776C9.00917 11.4577 8.46412 10.5688 8.30568 10.2968C8.14725 10.0253 8.28871 9.87816 8.42489 9.74284C8.54692 9.62116 8.69657 9.42571 8.83249 9.26719C8.9679 9.10859 9.01309 8.99543 9.10365 8.81432C9.19429 8.63303 9.14893 8.47443 9.08114 8.33859C9.01309 8.20275 8.48535 6.85964 8.24386 6.32269Z"
        fill="white"
      />
      <defs>
        <linearGradient id="whatsapp-gradient" x1="10.9147" y1="21.9273" x2="10.9147" y2="0">
          <stop offset={0} stopColor="#1FAF38" />
          <stop offset={1} stopColor="#60D669" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SmsIcon() {
  return (
    <svg width={19} height={19} viewBox="0 0 18.8279 18.8277" fill="none">
      <path
        d="M0.247196 6.42278C0.247196 5.82633 0.257279 5.2473 0.277446 4.68569C0.342529 2.85419 0.375529 1.93753 1.12811 1.18678C1.87978 0.436026 2.83036 0.395692 4.73245 0.315942C5.83398 0.269908 6.93636 0.246986 8.03886 0.247192C9.19111 0.247192 10.303 0.271026 11.3453 0.315026C13.2474 0.395692 14.1979 0.436026 14.9496 1.18678C15.7022 1.93844 15.7352 2.85419 15.8003 4.68569C15.8409 5.84339 15.8409 7.00216 15.8003 8.15986C15.7352 9.99136 15.7022 10.9071 14.9496 11.6579C14.1979 12.4095 13.2474 12.4499 11.3453 12.5296C10.7727 12.5541 10.182 12.5724 9.57336 12.5846C8.99586 12.5938 8.70711 12.6002 8.4532 12.6955C8.19928 12.7918 7.9857 12.9733 7.55945 13.3354L5.86086 14.7782C5.75781 14.866 5.62681 14.9141 5.49145 14.9139C5.34151 14.9139 5.19764 14.8546 5.09119 14.749C4.98473 14.6434 4.92432 14.5 4.92311 14.3501V12.5379L4.73245 12.5296C2.83036 12.4499 1.87978 12.4095 1.12811 11.6588C0.376446 10.9071 0.342529 9.99136 0.277446 8.15894C0.25702 7.58045 0.246935 7.00163 0.247196 6.42278Z"
        strokeWidth={0.49}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#0D99FF"
      />
      <path
        d="M10.3745 16.3622C10.6284 16.4584 10.842 16.6399 11.2683 17.002L12.9669 18.4449C13.0702 18.5328 13.2015 18.581 13.3372 18.5805C13.6507 18.5805 13.9055 18.3284 13.9055 18.0168V16.2045L14.0953 16.1963C15.9974 16.1156 16.9479 16.0753 17.6996 15.3254C18.4522 14.5738 18.4852 13.658 18.5503 11.8256C18.5909 10.6682 18.5909 9.50975 18.5503 8.35236C18.5264 7.67769 18.5063 7.12769 18.454 6.66386"
        strokeWidth={0.49}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#0D99FF"
      />
    </svg>
  );
}

export default function InviteScreen() {
  const router = useRouter();
  const { message, showToast } = useToast();

  const goBack = () => router.back();
  const goToSent = () => router.push("/profile/invite/sent");

  const shareViaWhatsApp = () => {
    const url = `https://wa.me/${CURRENT_USER_PHONE_E164}?text=${encodeURIComponent(SHARE_MESSAGE)}`;
    window.open(url, "_blank");
    goToSent();
  };

  const shareViaSms = () => {
    const url = `sms:${CURRENT_USER_PHONE_E164}?&body=${encodeURIComponent(SHARE_MESSAGE)}`;
    window.open(url, "_blank");
    goToSent();
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(INVITE_LINK);
    } catch {
      // ignore - best effort
    }
    showToast("Lien copié");
    goToSent();
  };

  const shareMainLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ text: SHARE_MESSAGE });
      } catch {
        // user cancelled or unsupported - ignore
      }
    }
    goToSent();
  };

  return (
    <>
      <div className="flex min-h-dvh flex-1 flex-col bg-bg-light">
        <div className="flex flex-row items-center gap-3" style={{ paddingTop: safeTop(8), paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingBottom: 8 }}>
          <button
            type="button"
            onClick={goBack}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-light bg-white active:opacity-80"
          >
            <ChevronLeft size={22} color="#0f1f3d" />
          </button>
        </div>

        <div className="flex-1 flex flex-col gap-3.5" style={{ paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 2 }}>
          <h1 className="text-[26px] font-bold text-secondary">Inviter un proche</h1>
          <p className="text-sm text-text-muted">
            Partagez ClikSet avec un proche pour qu&rsquo;il réserve son lavage en quelques secondes.
          </p>

          <div className="flex flex-col items-center gap-1 rounded-2xl bg-[#dbeafe] p-4">
            <span className="text-xs font-medium text-text-muted">Votre code d&rsquo;invitation</span>
            <span className="text-[28px] font-bold text-[#25285a]">{INVITE_CODE}</span>
            <span className="text-xs text-action">{INVITE_LINK_DISPLAY}</span>
          </div>

          <span className="text-sm font-semibold text-secondary">Partager via</span>

          <button
            type="button"
            onClick={shareViaWhatsApp}
            className="flex flex-row items-center gap-3 rounded-2xl border border-border-light bg-white p-3.5 text-left active:opacity-80"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#dcfce7]">
              <WhatsAppIcon />
            </div>
            <span className="text-sm font-medium text-secondary">WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={shareViaSms}
            className="flex flex-row items-center gap-3 rounded-2xl border border-border-light bg-white p-3.5 text-left active:opacity-80"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#dbeafe]">
              <SmsIcon />
            </div>
            <span className="text-sm font-medium text-secondary">SMS</span>
          </button>

          <button
            type="button"
            onClick={copyLink}
            className="flex flex-row items-center gap-3 rounded-2xl border border-border-light bg-white p-3.5 text-left active:opacity-80"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#dbeafe]">
              <Link2 size={18} color="#2563eb" />
            </div>
            <span className="text-sm font-medium text-secondary">Copier le lien</span>
          </button>
        </div>

        <div className="border-t" style={{ borderColor: "#e1e8f5", paddingLeft: "clamp(16px, 5vw, 20px)", paddingRight: "clamp(16px, 5vw, 20px)", paddingTop: 22, paddingBottom: safeBottom(24) }}>
          <button type="button" onClick={shareMainLink} className="flex w-full items-center justify-center rounded-[14px] bg-action py-4 active:opacity-80">
            <span className="text-base font-semibold text-white">Partager mon lien</span>
          </button>
        </div>
      </div>

      <Toast message={message} />
    </>
  );
}
