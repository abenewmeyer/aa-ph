'use server';

import { NextRequest, NextResponse } from 'next/server';

const formatDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
};

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const title = searchParams.get('title');
    const startStr = searchParams.get('start');
    const endStr = searchParams.get('end');
    const description = searchParams.get('description');
    const location = searchParams.get('location');

    if (!title || !startStr || !endStr) {
        return new NextResponse('Missing required parameters', { status: 400 });
    }

    const startDate = new Date(startStr);
    const endDate = new Date(endStr);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        return new NextResponse('Invalid date format', { status: 400 });
    }
    
    const uid = `${formatDate(startDate)}-${Math.random().toString(36).substr(2, 9)}@aainthe.ph`;

    const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//AA in the PH//NONSGML v1.0//EN',
        'BEGIN:VEVENT',
        `UID:${uid}`,
        `DTSTAMP:${formatDate(new Date())}`,
        `DTSTART:${formatDate(startDate)}`,
        `DTEND:${formatDate(endDate)}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${description || ''}`,
        `LOCATION:${location || ''}`,
        'END:VEVENT',
        'END:VCALENDAR'
    ].join('\r\n');

    const headers = {
        'Content-Type': 'text/calendar; charset=utf-8',
        'Content-Disposition': 'attachment; filename="event.ics"',
    };

    return new NextResponse(icsContent, { status: 200, headers });
}
