import directorId from "./assets/director-id.webp";
import { SectionTitle } from "./SectionTitle";
import { useScrollReveal } from "./useScrollReveal";

const tools = [
    ["Motion & Post-production", "After Effects, Premiere Pro, Autodesk Flame"],
    ["Design & Look Development", "Illustrator, Photoshop"],
    ["3D & AI Workflow", "Cinema 4D, ComfyUI"],
];

export function AboutSection() {
    const sectionRef = useScrollReveal();
    return (
        <section ref={sectionRef} id="about" className="folio-section profile-section" aria-labelledby="profile-heading">
            <div className="folio-shell">
                <div className="profile-heading" data-reveal="">
                    <SectionTitle id="profile-heading" lines={["About"]} />
                </div>
                <div className="profile-spread">
                    <figure className="profile-figure" data-reveal="">
                        <div className="profile-print">
                            <img className="profile-portrait" src={directorId} width="1086" height="1448"
                                alt="안경을 쓴 우욱환 캐릭터의 정면 증명사진" loading="lazy" decoding="async" />
                        </div>
                        <figcaption><strong>우욱환</strong><span>AI 비주얼 디렉터</span></figcaption>
                    </figure>
                    <div className="profile-content">
                        <h3 className="profile-eyebrow" data-reveal="">Philosophy</h3>
                        <p className="profile-lead" lang="ko" data-reveal="">영상 제작의 전 과정을 이해하고, 기획·연출·편집·후반 작업을 하나의 흐름으로 통합해 디렉팅합니다.</p>
                        <p className="profile-copy" lang="ko" data-reveal="">드로잉 기반 스토리보드와 AI 기반 제작 워크플로우를 활용해 아이디어를 빠르고 명확하게 비주얼로 구현합니다. 클라이언트와의 원활한 커뮤니케이션을 통해 프로젝트의 방향성과 완성도를 끝까지 책임지며, 메시지가 선명한 결과물을 만들어냅니다.</p>
                        <SectionTitle as="h3" className="profile-tools-heading" data-reveal="" lines={["Tools & Workflow"]} />
                        <dl className="profile-tools" data-reveal="">
                            {tools.map(([area, applications]) => (
                                <div key={area}><dt>{area}</dt><dd>{applications}</dd></div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function ContactSection({ onNavigate }) {
    const sectionRef = useScrollReveal();
    return (
        <footer ref={sectionRef} id="contact" className="contact-section" aria-labelledby="contact-heading">
            <div className="folio-shell">
                <div className="contact-top" data-reveal="">
                    <p>Contact</p>
                    <a href="#top" onClick={event => onNavigate(event, "#top")}>맨 위로 <span aria-hidden="true">↑</span></a>
                </div>
                <SectionTitle id="contact-heading" data-reveal="" lines={["Start a Conversation."]} />
                <address className="contact-details" data-reveal="">
                    <a href="mailto:wwh9022@gmail.com">
                        <span>Email</span><strong>wwh9022@gmail.com</strong><i aria-hidden="true">↗</i>
                    </a>
                    <a href="tel:+821039289022">
                        <span>Phone</span><strong>010-3928-9022</strong><i aria-hidden="true">↗</i>
                    </a>
                </address>
            </div>
        </footer>
    );
}
