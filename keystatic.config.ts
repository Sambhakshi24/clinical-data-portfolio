import { config, fields, collection } from '@keystatic/core';

export default config({
    storage: {
        kind: 'local',
    },
    collections: {
        projects: collection({
            label: 'Projects',
            slugField: 'title',
            path: 'content/projects/*',
            format: { contentField: 'content' },
            schema: {
                title: fields.slug({ name: { label: 'Title' } }),
                subtitle: fields.text({ label: 'Subtitle' }),
                icon: fields.select({
                    label: 'Icon',
                    options: [
                        { label: 'Heart/ECG', value: 'heart' },
                        { label: 'Shield/Security', value: 'shield' },
                        { label: 'Microscope/Research', value: 'microscope' },
                        { label: 'Activity/Pulse', value: 'activity' },
                    ],
                    defaultValue: 'activity',
                }),
                date: fields.date({ label: 'Date' }),
                coverImage: fields.image({
                    label: 'Cover Image',
                    directory: 'public/assets/projects',
                    publicPath: '/assets/projects',
                }),
                description: fields.text({ label: 'Short Description', multiline: true }),
                metrics: fields.array(
                    fields.object({
                        label: fields.text({ label: 'Label' }),
                        value: fields.text({ label: 'Value' }),
                        color: fields.text({ label: 'Color Hex (e.g. #00F0FF)' }),
                    }),
                    { label: 'Key Metrics' }
                ),
                techStack: fields.array(
                    fields.text({ label: 'Technology' }),
                    { label: 'Tech Stack', itemLabel: (props) => props.value }
                ),
                content: fields.document({
                    label: 'Case Study Content',
                    formatting: true,
                    dividers: true,
                    links: true,
                    images: {
                        directory: 'public/assets/projects',
                        publicPath: '/assets/projects',
                    },
                }),
                projectDocument: fields.file({
                    label: 'Project Case Study/Report (PDF)',
                    directory: 'public/assets/projects/docs',
                    publicPath: '/assets/projects/docs',
                }),
            },
        }),
        certifications: collection({
            label: 'Certifications',
            slugField: 'title',
            path: 'content/certifications/*',
            schema: {
                title: fields.slug({ name: { label: 'Title' } }),
                issuer: fields.text({ label: 'Issuer' }),
                date: fields.date({ label: 'Date Issued' }),
                credentialUrl: fields.url({ label: 'Credential URL (External)' }),
                credentialDocument: fields.file({
                    label: 'Certificate PDF/Doc',
                    directory: 'public/assets/certifications/docs',
                    publicPath: '/assets/certifications/docs',
                }),
                image: fields.image({
                    label: 'Certificate Image',
                    directory: 'public/assets/certifications',
                    publicPath: '/assets/certifications',
                }),
            },
        }),
        experience: collection({
            label: 'Experience',
            slugField: 'role',
            path: 'content/experience/*',
            format: 'yaml',
            schema: {
                role: fields.slug({ name: { label: 'Role Title' } }),
                company: fields.text({ label: 'Company Name' }),
                period: fields.text({ label: 'Period (e.g. 2020 - Present)' }),
                description: fields.text({ label: 'Description', multiline: true }),
                highlights: fields.array(fields.text({ label: 'Key Achievement' }), { label: 'Highlights/Achievements', itemLabel: (props) => props.value }),
                metrics: fields.array(fields.object({
                    value: fields.text({ label: 'Value' }),
                    label: fields.text({ label: 'Label' }),
                    trend: fields.text({ label: 'Trend (e.g. +25%)' }),
                }), { label: 'Impact Metrics' }),
            },
        }),
        education: collection({
            label: 'Education',
            slugField: 'degree',
            path: 'content/education/*',
            format: 'yaml',
            schema: {
                degree: fields.slug({ name: { label: 'Degree' } }),
                institution: fields.text({ label: 'Institution' }),
                year: fields.text({ label: 'Year (e.g. 2018)' }),
                details: fields.text({ label: 'Details/Specialization', multiline: true }),
            },
        }),
        skills: collection({
            label: 'Skills',
            slugField: 'category',
            path: 'content/skills/*',
            format: 'yaml',
            schema: {
                category: fields.slug({ name: { label: 'Category Name' } }),
                icon: fields.select({
                    label: 'Icon',
                    options: [
                        { label: 'Brain/AI', value: 'brain' },
                        { label: 'Database/Data', value: 'database' },
                        { label: 'Activity/Signal', value: 'activity' },
                        { label: 'Code/Dev', value: 'code' },
                    ],
                    defaultValue: 'code',
                }),
                skills: fields.array(fields.text({ label: 'Skill Name' }), { label: 'Skills List', itemLabel: (props) => props.value }),
                color: fields.text({ label: 'Color Hex (e.g. #00F0FF)' }),
            },
        }),
    },
});
