import { EncouragementTool } from '@/components/EncouragementTool';
import { useTranslation } from '@/hooks/useTranslation';

export default function EncouragementPage() {
    const { t } = useTranslation();
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">{t('encouragement_title')}</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">{t('encouragement_intro')}</p>
                </div>

                <EncouragementTool />
            </div>
        </div>
    );
}
