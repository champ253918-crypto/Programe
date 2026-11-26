import LessonDetailLoader from './LessonDetailClient';

import { Suspense } from 'react';
import LessonDetailClient from './LessonDetailClient';

async function LessonDetailContent({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return <LessonDetailClient id={id} />;
}

export default function Page({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense fallback={<p>กำลังโหลด...</p>}>
            <LessonDetailContent params={params} />
        </Suspense>
    );

}