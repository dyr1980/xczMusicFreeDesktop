import { useCallback, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SettingsCard } from '../components/SettingsCard';
import { Button } from '@renderer/mainWindow/components/ui/Button';
import { A } from '@renderer/mainWindow/components/ui/A';
import systemUtil from '@infra/systemUtil/renderer';
import { showModal } from '@renderer/mainWindow/components/ui/Modal/modalManager';

const GITHUB_REPO = 'https://github.com/dyr1980/xczMusicFreeDesktop';
const GITHUB_ISSUES = 'https://github.com/dyr1980/xczMusicFreeDesktop/issues';
const LICENSE_URL = `${GITHUB_REPO}/blob/master/LICENSE`;

export function AboutSection() {
    const { t } = useTranslation();
    const [updateStatus, setUpdateStatus] = useState<string>('');
    const [checking, setChecking] = useState(false);

    const handleCheckUpdate = useCallback(async () => {
        setChecking(true);
        setUpdateStatus('');
        try {
            const info = await systemUtil.checkUpdate();
            if (info.update) {
                showModal('UpdateModal', { updateInfo: info.update });
            } else {
                setUpdateStatus(t('settings.about.already_latest_v2'));
            }
        } catch {
            setUpdateStatus(t('settings.about.check_update_failed'));
        } finally {
            setChecking(false);
        }
    }, []);

    return (
        <>
            {/* 关于 */}
            <SettingsCard
                title={t('settings.about.title')}
                subtitle={t('settings.about.subtitle')}
                action={
                    <div className="p-setting__action-row">
                        {updateStatus && (
                            <span className="p-setting__action-hint">{updateStatus}</span>
                        )}
                        <Button
                            variant="secondary"
                            size="sm"
                            loading={checking}
                            onClick={handleCheckUpdate}
                        >
                            {t('settings.about.check_update_btn')}
                        </Button>
                    </div>
                }
            >
                <div className="p-setting__about-grid">
                    <div className="p-setting__about-column">
                        <InfoRow
                            label={t('settings.about.current_version_label')}
                            value={`v${globalContext.appVersion}`}
                        />
                        <LinkRow label="License" text="AGPL-3.0" url={LICENSE_URL} />
                        <AuthorRow />
                    </div>
                    <div className="p-setting__about-column">
                        <LinkRow label="GitHub" text="xczMusicFreeDesktop" url={GITHUB_REPO} />
                        <LinkRow
                            label={t('settings.about.issues_link')}
                            text="GitHub Issues"
                            url={GITHUB_ISSUES}
                        />
                    </div>
                </div>
            </SettingsCard>
        </>
    );
}

function InfoRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="p-setting__info-row">
            <span className="p-setting__info-label">{label}</span>
            <span className="p-setting__info-value">{value}</span>
        </div>
    );
}

const CAT_EMOJIS = ['😾', '😿', '🙀', '😽', '😼', '😻', '😹', '😸', '🐱'];

function AuthorRow() {
    const { t } = useTranslation();
    const containerRef = useRef<HTMLSpanElement>(null);

    const handleClick = useCallback(() => {
        const container = containerRef.current;
        if (!container) return;

        const emoji = CAT_EMOJIS[Math.floor(Math.random() * CAT_EMOJIS.length)];
        const el = document.createElement('span');
        el.className = 'p-setting__cat-float';
        el.textContent = emoji;
        el.style.left = `${Math.random() * 60 + 20}%`;
        container.appendChild(el);
        el.addEventListener('animationend', () => el.remove());
    }, []);

    return (
        <div className="p-setting__info-row">
            <span className="p-setting__info-label">{t('settings.about.author_label')}</span>
            <span
                ref={containerRef}
                className="p-setting__info-value p-setting__author-value"
                onClick={handleClick}
            >
                {t('settings.about.author_name')}
            </span>
        </div>
    );
}

function LinkRow({ label, text, url }: { label: string; text: string; url: string }) {
    return (
        <div className="p-setting__info-row">
            <span className="p-setting__info-label">{label}</span>
            <A href={url}>{text}</A>
        </div>
    );
}
