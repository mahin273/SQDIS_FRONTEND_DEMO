import { MockAdapter } from './mockAdapter'

export function registerHandlers(mock: MockAdapter) {
    // --- Tech Debt (Moved to top to prevent shadowing) ---
    const mockDebtItems = [
        {
            id: 'debt1',
            marker: 'TODO',
            content: 'Refactor auth logic to support OAuth2',
            filePath: 'src/auth/service.ts',
            lineNumber: 42,
            status: 'OPEN',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
            creatorName: 'Alice Cooper',
            repositoryName: 'backend-services'
        },
        {
            id: 'debt2',
            marker: 'FIXME',
            content: 'Memory leak in data processing loop',
            filePath: 'src/data/processor.ts',
            lineNumber: 128,
            status: 'OPEN',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
            creatorName: 'Bob Smith',
            repositoryName: 'data-pipeline'
        },
        {
            id: 'debt3',
            marker: 'HACK',
            content: 'Hardcoded timeout for legacy API',
            filePath: 'src/api/client.ts',
            lineNumber: 15,
            status: 'RESOLVED',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
            resolvedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
            creatorName: 'Charlie Day',
            resolverName: 'Alice Cooper',
            repositoryName: 'frontend-monorepo'
        },
        {
            id: 'debt4',
            marker: 'XXX',
            content: 'This needs to be rewritten entirely',
            filePath: 'src/legacy/utils.js',
            lineNumber: 1,
            status: 'OPEN',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
            creatorName: 'Dave Grohl',
            repositoryName: 'legacy-core'
        }
    ]

    mock.onGet('/debt').reply(200, {
        success: true,
        data: mockDebtItems
    })

    mock.onGet('/debt/hotspots').reply(200, {
        success: true,
        data: [
            {
                filePath: 'src/legacy/utils.js',
                debtCount: 15,
                weightedScore: 45,
                markers: [
                    { marker: 'XXX', count: 5 },
                    { marker: 'FIXME', count: 10 }
                ]
            },
            {
                filePath: 'src/auth/service.ts',
                debtCount: 8,
                weightedScore: 20,
                markers: [
                    { marker: 'TODO', count: 5 },
                    { marker: 'HACK', count: 3 }
                ]
            }
        ]
    })

    mock.onGet('/debt/trends').reply(200, {
        success: true,
        data: Array.from({ length: 30 }, (_, i) => ({
            date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            value: 100 + Math.floor(Math.random() * 20),
            introduced: Math.floor(Math.random() * 5),
            resolved: Math.floor(Math.random() * 3)
        }))
    })

    mock.onGet('/debt/recommendations').reply(200, {
        success: true,
        data: [
            {
                id: 'rec1',
                priority: 'HIGH',
                title: 'Refactor Legacy Utils',
                description: 'The utils.js file has a high concentration of critical issues.',
                filePath: 'src/legacy/utils.js',
                estimatedEffort: '3 days'
            },
            {
                id: 'rec2',
                priority: 'MEDIUM',
                title: 'Standardize Auth Timeout',
                description: 'Replace hardcoded timeouts with a configurable retry policy.',
                filePath: 'src/api/client.ts',
                estimatedEffort: '1 day'
            }
        ]
    })

    mock.onGet('/debt/attribution').reply(200, {
        success: true,
        data: [
            { developerId: 'u1', developerName: 'Alice Cooper', introduced: 5, resolved: 12, netDebt: -7 },
            { developerId: 'u2', developerName: 'Bob Smith', introduced: 8, resolved: 3, netDebt: 5 },
            { developerId: 'u3', developerName: 'Charlie Day', introduced: 2, resolved: 2, netDebt: 0 },
            { developerId: 'u4', developerName: 'Dave Grohl', introduced: 15, resolved: 0, netDebt: 15 }
        ]
    })

    mock.onGet('/debt/modules').reply(200, {
        success: true,
        data: []
    })

    // Relaxed Regex for ID matching (matches anything that is NOT a specific endpoint)
    mock.onGet(/\/debt\/(?!(hotspots|trends|recommendations|attribution|modules))[^/?]+/).reply((config: any) => {
        const id = config.url?.split('/').pop()?.split('?')[0]
        const item = mockDebtItems.find(i => i.id === id) || mockDebtItems[0]
        return [200, { success: true, data: item }]
    })

    // --- Onboarding ---
    const mockOnboardingDevelopers = [
        {
            id: 'ob1',
            user: {
                id: 'u-new1',
                name: 'Junior Dev',
                email: 'junior@example.com',
                avatarUrl: undefined
            },
            team: {
                id: 'team1',
                name: 'Frontend Team'
            },
            mentor: {
                id: 'u2',
                name: 'Bob Smith',
                email: 'bob@example.com',
                avatarUrl: undefined
            },
            startDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
            endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 80).toISOString(),
            status: 'IN_PROGRESS',
            daysRemaining: 80,
            progress: 15,
            milestones: [
                { id: 'm1', type: 'FIRST_COMMIT', achievedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(), description: 'First code commit' },
                { id: 'm2', type: 'FIRST_Review', achievedAt: null, description: 'First code review' },
                { id: 'm3', type: 'FIRST_BUGFIX', achievedAt: null, description: 'First bug fix' }
            ],
            checklist: [
                { id: 'c1', title: 'Setup Environment', description: 'Install VS Code, Node, Git', isCompleted: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 9).toISOString() },
                { id: 'c2', title: 'Read Documentation', description: 'Read the onboarding docs', isCompleted: false, completedAt: null },
                { id: 'c3', title: 'Join Slack Channels', description: 'Join #general, #dev', isCompleted: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 9).toISOString() }
            ],
            commitCount: 5,
            avgDqs: 8.5
        },
        {
            id: 'ob2',
            user: {
                id: 'u-new2',
                name: 'Intern Alice',
                email: 'alice.intern@example.com',
                avatarUrl: undefined
            },
            team: {
                id: 'team2',
                name: 'Backend Team'
            },
            mentor: undefined,
            startDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 40).toISOString(),
            endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 50).toISOString(),
            status: 'AT_RISK',
            daysRemaining: 50,
            progress: 20,
            milestones: [
                { id: 'm1', type: 'FIRST_COMMIT', achievedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 35).toISOString(), description: 'First code commit' },
                { id: 'm2', type: 'FIRST_Review', achievedAt: null, description: 'First code review' }
            ],
            checklist: [
                { id: 'c1', title: 'Setup Environment', description: 'Install VS Code, Node, Git', isCompleted: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 39).toISOString() }
            ],
            commitCount: 2,
            avgDqs: 6.0
        },
        {
            id: 'ob3',
            user: {
                id: 'u-new3',
                name: 'Senior New Hire',
                email: 'senior.new@example.com',
                avatarUrl: undefined
            },
            team: {
                id: 'team1',
                name: 'Frontend Team'
            },
            mentor: {
                id: 'u1',
                name: 'Demo User',
                email: 'demo@example.com',
                avatarUrl: undefined
            },
            startDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 85).toISOString(),
            endDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
            status: 'COMPLETED',
            daysRemaining: 0,
            progress: 100,
            milestones: [
                { id: 'm1', type: 'FIRST_COMMIT', achievedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 80).toISOString(), description: 'First code commit' },
                { id: 'm2', type: 'FIRST_Review', achievedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 75).toISOString(), description: 'First code review' },
                { id: 'm3', type: 'FIRST_BUGFIX', achievedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 70).toISOString(), description: 'First bug fix' },
                { id: 'm4', type: 'FIRST_FEATURE', achievedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(), description: 'First feature' }
            ],
            checklist: [
                { id: 'c1', title: 'Setup Environment', description: 'Install VS Code, Node, Git', isCompleted: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 84).toISOString() },
                { id: 'c2', title: 'Read Documentation', description: 'Read the onboarding docs', isCompleted: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 83).toISOString() }
            ],
            commitCount: 45,
            avgDqs: 9.2
        }
    ]

    mock.onGet('/onboarding/stats').reply(200, {
        success: true,
        inProgress: 1,
        atRisk: 1,
        completed: 1,
        withoutMentor: 1
    })

    mock.onGet('/onboarding/templates').reply(200, {
        success: true,
        data: [
            { id: 't1', name: 'Frontend Developer' },
            { id: 't2', name: 'Backend Developer' },
            { id: 't3', name: 'Fullstack Developer' }
        ]
    })

    mock.onGet('/onboarding').reply((config: any) => {
        // Simple filtering if needed, for now return all
        return [200, { success: true, data: mockOnboardingDevelopers }]
    })

    mock.onGet(/^\/onboarding\/(?!stats|templates)[^/]+$/).reply((config: any) => {
        const id = config.url?.split('/').pop()
        const dev = mockOnboardingDevelopers.find(d => d.id === id) || mockOnboardingDevelopers[0]
        return [200, { success: true, data: dev }]
    })

    mock.onPatch(/^\/onboarding\/[^/]+\/mentor$/).reply(200, { success: true })
    mock.onPatch(/^\/onboarding\/[^/]+\/extend$/).reply(200, { success: true })
    mock.onPatch(/^\/onboarding\/[^/]+\/complete$/).reply(200, { success: true })


    // --- Auth ---
    mock.onPost('/auth/login').reply(200, {
        success: true,
        data: {
            user: {
                id: 'user-123',
                email: 'demo@example.com',
                name: 'Demo User',
                role: 'OWNER',
                onboardingCompleted: true,
            },
            tokens: {
                accessToken: 'mock-access-token',
                refreshToken: 'mock-refresh-token',
            },
        },
    })

    mock.onPost('/auth/logout').reply(200, { success: true })

    mock.onGet('/auth/me').reply(200, {
        success: true,
        data: {
            id: 'user-123',
            email: 'demo@example.com',
            name: 'Demo User',
            role: 'developer',
            onboardingCompleted: true,
        },
    })

    mock.onPost('/auth/refresh').reply(200, {
        success: true,
        data: {
            accessToken: 'mock-new-access-token',
            refreshToken: 'mock-new-refresh-token',
        },
    })

    mock.onGet('/auth/organizations').reply(200, {
        success: true,
        data: [
            {
                id: 'org-1',
                name: 'Demo Organization',
                slug: 'demo-org',
                role: 'OWNER'
            }
        ]
    })

    mock.onGet('/organizations/invitations').reply(200, {
        success: true,
        data: []
    })

    mock.onPost('/organizations').reply(200, {
        success: true,
        data: {
            id: 'org-new',
            name: 'New Organization',
            slug: 'new-org',
            role: 'OWNER',
            createdAt: new Date().toISOString()
        }
    })

    // --- Organizations ---
    // Simple regex-like matching support in mockAdapter is rudimentary (includes), so we register common paths
    mock.onGet('/organizations/org-1').reply(200, {
        success: true,
        data: {
            id: 'org-1',
            name: 'Demo Organization',
            slug: 'demo-org',
            ownerId: 'user-123',
            createdAt: new Date().toISOString()
        }
    })

    mock.onGet('/organizations/org-1/members').reply(200, {
        success: true,
        data: {
            items: [
                { id: 'mem1', userId: 'user-123', name: 'Demo User', email: 'demo@example.com', role: 'OWNER', joinedAt: new Date().toISOString() },
                { id: 'mem2', userId: 'dev1', name: 'Alice Cooper', email: 'alice@example.com', role: 'DEVELOPER', joinedAt: new Date().toISOString() }
            ],
            total: 2,
            page: 1,
            limit: 20,
            totalPages: 1
        }
    })

    // --- Dashboard ---
    mock.onGet('/dashboard/stats').reply(200, {
        success: true,
        data: {
            totalRepositories: 42,
            totalTeams: 8,
            totalDevelopers: 156,
            totalProjects: 12,
            totalCommits: 3450,
            bugFixCommits: 890,
            avgCoverage: 78.5,
            avgSQS: 82.3,
            riskyModulesCount: 5,
        },
    })

    mock.onGet('/dashboard/sqs-trend').reply(200, {
        success: true,
        data: Array.from({ length: 30 }, (_, i) => ({
            date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            value: 70 + Math.random() * 20,
        })),
    })

    mock.onGet('/dashboard/commit-trend').reply(200, {
        success: true,
        data: Array.from({ length: 30 }, (_, i) => ({
            date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            value: Math.floor(Math.random() * 50),
        })),
    })

    mock.onGet('/dashboard/top-repositories').reply(200, {
        success: true,
        data: [
            { id: '1', name: 'frontend-monorepo', fullName: 'org/frontend-monorepo', sqs: 92, coverage: 85, commits: 1200 },
            { id: '2', name: 'backend-services', fullName: 'org/backend-services', sqs: 88, coverage: 90, commits: 3500 },
            { id: '3', name: 'user-auth-service', fullName: 'org/user-auth-service', sqs: 75, coverage: 65, commits: 450 },
            { id: '4', name: 'payment-gateway', fullName: 'org/payment-gateway', sqs: 95, coverage: 98, commits: 800 },
            { id: '5', name: 'legacy-api', fullName: 'org/legacy-api', sqs: 45, coverage: 30, commits: 150 },
        ],
    })

    mock.onGet('/dashboard/top-developers').reply(200, {
        success: true,
        data: [
            { id: 'dev1', name: 'Alice Cooper', email: 'alice@example.com', dqs: 95, commits: 120 },
            { id: 'dev2', name: 'Bob Smith', email: 'bob@example.com', dqs: 88, commits: 95 },
            { id: 'dev3', name: 'Charlie Brown', email: 'charlie@example.com', dqs: 82, commits: 110 },
            { id: 'dev4', name: 'Diana Prince', email: 'diana@example.com', dqs: 91, commits: 145 },
            { id: 'dev5', name: 'Evan Wright', email: 'evan@example.com', dqs: 76, commits: 60 },
        ]
    })

    mock.onGet('/dashboard/top-teams').reply(200, {
        success: true,
        data: [
            { id: 'team1', name: 'Core Platform', avgDqs: 88, memberCount: 5 },
            { id: 'team2', name: 'Frontend', avgDqs: 92, memberCount: 8 },
            { id: 'team3', name: 'Mobile', avgDqs: 85, memberCount: 4 },
        ]
    })

    mock.onGet('/dashboard/recent-activity').reply(200, {
        success: true,
        data: [
            { id: 'act1', type: 'commit', message: 'feat: add new dashboard widgets', author: 'Alice Cooper', repository: 'frontend-monorepo', timestamp: new Date().toISOString() },
            { id: 'act2', type: 'pr_merge', message: 'Merge pull request #123 from feat/auth', author: 'Bob Smith', repository: 'auth-service', timestamp: new Date(Date.now() - 3600000).toISOString() },
            { id: 'act3', type: 'alert', message: 'High complexity detected in utils.ts', author: 'System', repository: 'backend-core', timestamp: new Date(Date.now() - 7200000).toISOString() },
        ]
    })

    mock.onGet('/dashboard/alerts').reply(200, {
        success: true,
        data: [
            { id: 'alt1', type: 'risky_module', severity: 'high', title: 'Critical Complexity in Auth Service', description: 'Cyclomatic complexity exceeded threshold (25)', timestamp: new Date().toISOString() },
            { id: 'alt2', type: 'low_score', severity: 'warning', title: 'Declining Coverage', description: 'Test coverage dropped below 80% in Payment Module', timestamp: new Date(Date.now() - 86400000).toISOString() },
        ]
    })

    // --- Teams ---
    mock.onGet('/teams').reply(200, {
        success: true,
        data: [
            { id: 'team1', name: 'Core Platform', description: 'Platform infrastructure', memberCount: 5, leadId: 'user-123' },
            { id: 'team2', name: 'Frontend', description: 'Web and Mobile', memberCount: 8, leadId: 'dev4' },
            { id: 'team3', name: 'Mobile', description: 'iOS and Android', memberCount: 4, leadId: 'dev5' }
        ]
    })

    // Match /teams/any-id
    mock.onGet(/\/teams\/[^/]+$/).reply(200, {
        success: true,
        data: { id: 'team1', name: 'Core Platform', description: 'Platform infrastructure', memberCount: 5, leadId: 'user-123' }
    })

    mock.onPost('/teams').reply(200, {
        success: true,
        data: { id: 'team-new', name: 'New Team', description: 'Newly created team', memberCount: 1, leadId: 'user-123' }
    })

    // --- Projects ---
    mock.onGet(/^\/projects$/).reply(200, { // Exact match start/end to avoid matching /projects/123 accidentaly if order mix up (though order is push based)
        success: true,
        data: [
            { id: 'proj1', name: 'LMS Platform', description: 'Learning Management System', status: 'active', teamId: 'team2' },
            { id: 'proj2', name: 'Analytics Engine', description: 'Big data processing', status: 'active', teamId: 'team1' },
            { id: 'proj3', name: 'Mobile App', description: 'Student companion app', status: 'beta', teamId: 'team3' }
        ]
    })

    mock.onGet(/\/projects\/[^/]+$/).reply(200, {
        success: true,
        data: { id: 'proj1', name: 'LMS Platform', description: 'Learning Management System', status: 'active', teamId: 'team2' }
    })

    mock.onGet(/\/projects\/[^/]+\/metrics$/).reply(200, {
        success: true,
        data: { coverage: 85, sqs: 92, bugs: 12, vulnerabilities: 0, debtRatio: 5.2 }
    })

    // --- Developers & Leaderboard ---
    mock.onGet(/^\/leaderboard$/).reply(200, {
        success: true,
        entries: [
            {
                rank: 1,
                developerId: 'dev1',
                developerName: 'Alice Cooper',
                developerEmail: 'alice@example.com',
                avatarUrl: '',
                dqs: 95,
                dqsTrend: 5,
                commitCount: 120,
                bugFixCount: 15,
                featureCount: 80,
                refactorCount: 10,
                testCount: 15,
                docsCount: 5,
                coverage: 92,
                churn: 12,
                reviewsGiven: 45,
                reviewsReceived: 12,
                prMergeRate: 98,
                avgReviewTurnaround: 4.5,
                streak: 12,
                teamNames: ['Core Platform']
            },
            {
                rank: 2,
                developerId: 'dev2',
                developerName: 'Bob Smith',
                developerEmail: 'bob@example.com',
                avatarUrl: '',
                dqs: 88,
                dqsTrend: 2,
                commitCount: 95,
                bugFixCount: 8,
                featureCount: 60,
                refactorCount: 15,
                testCount: 12,
                docsCount: 8,
                coverage: 85,
                churn: 15,
                reviewsGiven: 30,
                reviewsReceived: 20,
                prMergeRate: 95,
                avgReviewTurnaround: 5.2,
                streak: 5,
                teamNames: ['Frontend']
            }
        ]
    })

    mock.onGet('/leaderboard/teams').reply(200, {
        success: true,
        entries: [
            {
                rank: 1,
                teamId: 'team1',
                teamName: 'Core Platform',
                memberCount: 5,
                avgDqs: 89,
                dqsTrend: 3,
                totalCommits: 450,
                sprintVelocity: 45,
                avgReviewTurnaround: 4.2,
                technicalDebtReduction: 12,
                goalCompletionRate: 95
            },
            {
                rank: 2,
                teamId: 'team2',
                teamName: 'Frontend',
                memberCount: 8,
                avgDqs: 85,
                dqsTrend: 1,
                totalCommits: 380,
                sprintVelocity: 38,
                avgReviewTurnaround: 5.1,
                technicalDebtReduction: 8,
                goalCompletionRate: 88
            }
        ]
    })

    // Scores/DQS legacy endpoints mapping
    const mockDevelopers: Record<string, any> = {
        'user-123': {
            id: 'user-123',
            name: 'Demo User',
            email: 'demo@example.com',
            role: 'developer',
            joinedAt: new Date(Date.now() - 10000000000).toISOString(),
            dqs: 79,
            dqsTrend: 8,
            totalCommits: 50,
            bugsFixes: 12,
            reviewsCompleted: 15,
            teams: [{ id: 'team1', name: 'Core Platform', role: 'MEMBER' }],
            shapExplanation: [
                { feature: 'Code Quality', value: 82, contribution: 25 },
                { feature: 'Test Coverage', value: 75, contribution: 18 },
                { feature: 'Bug Fix Rate', value: 88, contribution: 15 },
                { feature: 'Review Participation', value: 70, contribution: 12 },
                { feature: 'Documentation', value: 65, contribution: 9 }
            ],
            reviewStats: { totalReviews: 15, avgTurnaround: '4.2 hours', approvalRate: 88, commentsPerReview: 3.5 }
        },
        'dev1': {
            id: 'dev1',
            name: 'Alice Cooper',
            email: 'alice@example.com',
            role: 'developer',
            joinedAt: new Date(Date.now() - 20000000000).toISOString(),
            dqs: 95,
            dqsTrend: 5,
            totalCommits: 120,
            bugsFixes: 25,
            reviewsCompleted: 45,
            teams: [{ id: 'team1', name: 'Core Platform', role: 'LEAD' }],
            shapExplanation: [
                { feature: 'Code Quality', value: 95, contribution: 30 },
                { feature: 'Test Coverage', value: 92, contribution: 22 },
                { feature: 'Bug Fix Rate', value: 98, contribution: 18 },
                { feature: 'Review Participation', value: 90, contribution: 15 },
                { feature: 'Documentation', value: 88, contribution: 10 }
            ],
            reviewStats: { totalReviews: 45, avgTurnaround: '2.1 hours', approvalRate: 95, commentsPerReview: 4.2 }
        },
        'dev2': {
            id: 'dev2',
            name: 'Bob Smith',
            email: 'bob@example.com',
            role: 'developer',
            joinedAt: new Date(Date.now() - 15000000000).toISOString(),
            dqs: 88,
            dqsTrend: 2,
            totalCommits: 95,
            bugsFixes: 18,
            reviewsCompleted: 30,
            teams: [{ id: 'team2', name: 'Frontend', role: 'MEMBER' }],
            shapExplanation: [
                { feature: 'Code Quality', value: 88, contribution: 26 },
                { feature: 'Test Coverage', value: 85, contribution: 20 },
                { feature: 'Bug Fix Rate', value: 90, contribution: 16 },
                { feature: 'Review Participation', value: 82, contribution: 14 },
                { feature: 'Documentation', value: 78, contribution: 12 }
            ],
            reviewStats: { totalReviews: 30, avgTurnaround: '3.5 hours', approvalRate: 90, commentsPerReview: 3.8 }
        }
    }

    mock.onGet(/\/scores\/dqs\/[^/]+$/).reply((config: any) => {
        const id = config.url?.split('/').pop()?.split('?')[0]
        const dev = mockDevelopers[id] || mockDevelopers['user-123']
        return [200, { success: true, data: dev, developer: dev, shapExplanation: dev.shapExplanation, reviewStats: dev.reviewStats }]
    })

    mock.onGet(/\/scores\/dqs\/[^/]+\/history$/).reply(200, {
        success: true,
        data: Array.from({ length: 30 }, (_, i) => ({
            date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            value: 70 + Math.random() * 20
        }))
    })

    // --- Repositories ---
    mock.onGet('/github/repositories').reply(200, {
        success: true,
        data: [
            { id: 'repo1', name: 'frontend-monorepo', fullName: 'org/frontend-monorepo', private: true, htmlUrl: 'https://github.com/org/frontend-monorepo', language: 'TypeScript', stars: 12, forks: 5, defaultBranch: 'main' },
            { id: 'repo2', name: 'backend-services', fullName: 'org/backend-services', private: true, htmlUrl: 'https://github.com/org/backend-services', language: 'Go', stars: 8, forks: 2, defaultBranch: 'master' }
        ]
    })

    // --- Sprints ---
    mock.onGet('/sprints').reply(200, {
        success: true,
        data: [
            {
                id: 'sprint1',
                name: 'Sprint 10',
                status: 'ACTIVE',
                startDate: new Date().toISOString(),
                endDate: new Date(Date.now() + 864000000).toISOString(),
                goal: 'Ship dashboard features',
                progress: 45,
                team: { id: 'team1', name: 'Core Platform' },
                teamId: 'team1'
            },
            {
                id: 'sprint2',
                name: 'Sprint 9',
                status: 'COMPLETED',
                startDate: new Date(Date.now() - 1200000000).toISOString(),
                endDate: new Date(Date.now() - 100000000).toISOString(),
                goal: 'Backend refactor',
                progress: 100,
                team: { id: 'team1', name: 'Core Platform' },
                teamId: 'team1'
            }
        ]
    })

    mock.onGet(/\/sprints\/[^/]+$/).reply(200, {
        success: true,
        data: {
            id: 'sprint1',
            name: 'Sprint 10',
            status: 'ACTIVE',
            startDate: new Date().toISOString(),
            endDate: new Date(Date.now() + 864000000).toISOString(),
            goal: 'Ship dashboard features',
            progress: 45,
            team: { id: 'team1', name: 'Core Platform' },
            teamId: 'team1'
        }
    })

    mock.onGet(/\/sprints\/[^/]+\/burndown$/).reply(200, {
        success: true,
        data: {
            totalWork: 150,
            completedWork: 45,
            remainingWork: 105,
            isOnTrack: true,
            projectedCompletion: new Date(Date.now() + 500000000).toISOString(),
            burndownData: Array.from({ length: 14 }, (_, i) => ({
                date: new Date(Date.now() - (13 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                idealRemaining: 150 - (i * (150 / 14)),
                actualRemaining: 150 - (i * (100 / 14)) // roughly
            }))
        }
    })

    mock.onGet(/\/sprints\/[^/]+\/health$/).reply(200, {
        success: true,
        data: {
            healthScore: 85,
            overallHealth: 'healthy',
            indicators: {
                bugIntroductionRate: { value: 5, status: 'good' },
                dqsTrend: { value: 8, status: 'good' },
                reviewTurnaround: { value: 120, status: 'warning' },
                codeChurn: { value: 25, status: 'good' },
                commitFrequency: { value: 15, status: 'good' }
            },
            recommendations: ['Consider breaking down tasks smaller', 'Review turnaround could be faster']
        }
    })

    mock.onGet(/\/sprints\/[^/]+\/contributions$/).reply(200, {
        success: true,
        data: {
            totalCommits: 250,
            totalReviews: 45,
            contributions: [
                { developerId: 'dev1', developerName: 'Alice Cooper', avatarUrl: '', totalCommits: 80, featureCommits: 60, bugfixCommits: 10, reviewsGiven: 20, avgDQS: 92, linesAdded: 1500, linesDeleted: 300 },
                { developerId: 'dev2', developerName: 'Bob Smith', avatarUrl: '', totalCommits: 60, featureCommits: 40, bugfixCommits: 15, reviewsGiven: 15, avgDQS: 88, linesAdded: 1000, linesDeleted: 200 }
            ]
        }
    })

    mock.onGet(/\/sprints\/[^/]+\/goals$/).reply(200, {
        success: true,
        data: [
            { id: 'g1', title: 'Complete Auth Module', metricType: 'FEATURE_COMMITS', targetValue: 50, currentValue: 30, progress: 60, status: 'IN_PROGRESS' },
            { id: 'g2', title: 'Reduce Bugs', metricType: 'BUGS_FIXED', targetValue: 10, currentValue: 8, progress: 80, status: 'IN_PROGRESS' }
        ]
    })

    mock.onGet(/\/sprints\/[^/]+\/retrospective$/).reply(200, {
        success: true,
        data: {
            wentWell: ['Team communication', 'Delivered core features'],
            needsImprovement: ['QA Bottleneck'],
            actionItems: ['Automate more tests'],
            notes: 'Good sprint overall'
        }
    })

    mock.onGet(/\/sprints\/[^/]+\/carry-over$/).reply(200, {
        success: true,
        data: {
            carriedIn: [{ id: 'co1', description: 'Legacy auth cleanup', fromSprintName: 'Sprint 9', reason: 'Time constraints' }],
            carriedOut: []
        }
    })

    mock.onGet('/sprints/analytics/velocity').reply(200, {
        success: true,
        data: {
            sprints: [
                { sprintId: 'sprint-old-1', sprintName: 'Sprint 7', totalCommits: 45, featureCommits: 30, avgDQS: 80, startDate: '2023-01-01', endDate: '2023-01-14' },
                { sprintId: 'sprint-old-2', sprintName: 'Sprint 8', totalCommits: 52, featureCommits: 40, avgDQS: 82, startDate: '2023-01-15', endDate: '2023-01-28' },
                { sprintId: 'sprint-old-3', sprintName: 'Sprint 9', totalCommits: 48, featureCommits: 35, avgDQS: 85, startDate: '2023-01-29', endDate: '2023-02-11' }
            ],
            avgVelocity: 48,
            velocityTrend: 'increasing',
            predictedNextVelocity: 50
        }
    })

    mock.onGet(/^\/reviews$/).reply(200, {
        success: true,
        data: {
            items: [
                { id: 'rev1', title: 'feat: Add user profile', author: 'dev1', prTitle: 'feat: Add user profile', pullRequestTitle: 'feat: Add user profile', prNumber: 101, repositoryName: 'frontend-monorepo', reviewer: { id: 'dev1', name: 'Alice Cooper' }, state: 'MERGED', submittedAt: new Date().toISOString(), repository: 'frontend-monorepo', turnaroundMinutes: 120, turnaroundClass: 'FAST' },
                { id: 'rev2', title: 'fix: Login bug', author: 'dev2', prTitle: 'fix: Login bug', pullRequestTitle: 'fix: Login bug', prNumber: 102, repositoryName: 'auth-service', reviewer: { id: 'dev2', name: 'Bob Smith' }, state: 'CHANGES_REQUESTED', submittedAt: new Date().toISOString(), repository: 'auth-service', turnaroundMinutes: 4500, turnaroundClass: 'SLOW' }
            ],
            total: 2,
            page: 1,
            limit: 20
        }
    })

    mock.onGet('/reviews/pending').reply(200, {
        success: true,
        data: []
    })

    mock.onGet(/\/reviews\/stats\/.*/).reply(200, {
        success: true,
        data: { totalReviews: 45, avgTurnaround: '1.2 days', approvalRate: 92, commentsPerReview: 3.5 }
    })

    mock.onGet(/\/reviews\/leaderboard.*/).reply(200, {
        success: true,
        data: [
            { reviewer: { id: 'dev1', name: 'Alice Cooper', avatarUrl: '' }, reviewCount: 45, avgTurnaroundMinutes: 120, approvalRate: 92, constructiveComments: 150 },
            { reviewer: { id: 'dev2', name: 'Bob Smith', avatarUrl: '' }, reviewCount: 38, avgTurnaroundMinutes: 180, approvalRate: 88, constructiveComments: 110 },
            { reviewer: { id: 'dev3', name: 'Charlie Brown', avatarUrl: '' }, reviewCount: 30, avgTurnaroundMinutes: 200, approvalRate: 85, constructiveComments: 90 }
        ]
    })

    mock.onGet(/\/reviews\/quality-metrics.*/).reply(200, {
        success: true,
        data: {
            totalComments: 156,
            avgCommentsPerReview: 3.2,
            commentClassification: {
                CONSTRUCTIVE: 85,
                NITPICK: 45,
                NEUTRAL: 26
            },
            reviewDepthScore: 8.5
        }
    })

    mock.onGet(/\/reviews\/activity-trend.*/).reply(200, {
        success: true,
        data: Array.from({ length: 14 }, (_, i) => ({
            date: new Date(Date.now() - (13 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            reviewCount: Math.floor(Math.random() * 10),
            avgTurnaroundMinutes: 100 + Math.random() * 100
        }))
    })

    mock.onGet('/reviews/repositories').reply(200, {
        success: true,
        data: [
            { id: '1', name: 'frontend-monorepo', fullName: 'org/frontend-monorepo' },
            { id: '2', name: 'backend-services', fullName: 'org/backend-services' }
        ]
    })

    // --- Releases ---
    mock.onGet('/releases').reply(200, {
        success: true,
        data: [
            { id: 'rel1', version: 'v1.2.0', name: 'Winter Update', status: 'RELEASED', targetDate: new Date().toISOString(), completedAt: new Date().toISOString() },
            { id: 'rel2', version: 'v1.3.0', name: 'Spring Features', status: 'PLANNED', targetDate: new Date(Date.now() + 5000000000).toISOString() }
        ]
    })

    // --- Goals ---
    // --- Goals ---
    const mockGoals = [
        {
            id: 'goal1',
            title: 'Increase Test Coverage',
            description: 'Achieve 90% unit test coverage across all core services',
            metricType: 'COVERAGE',
            targetValue: 90,
            currentValue: 82,
            status: 'IN_PROGRESS',
            operator: 'GTE',
            startDate: new Date(Date.now() - 1000000000).toISOString(),
            endDate: new Date(Date.now() + 1000000000).toISOString(),
            owner: { id: 'dev1', name: 'Alice Cooper' },
            team: { id: 'team1', name: 'Core Platform' },
            project: { id: 'proj1', name: 'Frontend Refactor' },
            keyResults: [
                { id: 'kr1', description: 'Auth service coverage > 90%', targetValue: 90, currentValue: 88, weight: 1, isAchieved: false },
                { id: 'kr2', description: 'API gateway coverage > 90%', targetValue: 90, currentValue: 75, weight: 1, isAchieved: false }
            ],
            keyResultsAchieved: 0,
            progress: 65
        },
        {
            id: 'goal2',
            title: 'Reduce Tech Debt',
            description: 'Lower the technical debt ratio below 5%',
            metricType: 'DEBT',
            targetValue: 5,
            currentValue: 12,
            status: 'AT_RISK',
            operator: 'LTE',
            startDate: new Date(Date.now() - 2000000000).toISOString(),
            endDate: new Date(Date.now() + 2000000000).toISOString(),
            owner: { id: 'dev2', name: 'Bob Smith' },
            team: { id: 'team2', name: 'Backend Services' },
            keyResults: [],
            keyResultsAchieved: 0,
            progress: 40
        },
        {
            id: 'goal3',
            title: 'Ship 20 Features',
            description: 'Deliver 20 new user-facing features this quarter',
            metricType: 'FEATURE',
            targetValue: 20,
            currentValue: 18,
            status: 'ACHIEVED',
            operator: 'GTE',
            startDate: new Date(Date.now() - 5000000000).toISOString(),
            endDate: new Date(Date.now() - 100000000).toISOString(),
            owner: { id: 'dev1', name: 'Alice Cooper' },
            team: { id: 'team1', name: 'Core Platform' },
            keyResults: [],
            keyResultsAchieved: 0,
            progress: 100
        }
    ]

    // Specific routes FIRST
    mock.onGet('/goals/dashboard').reply(200, {
        success: true,
        data: {
            activeGoals: 2,
            achievedGoals: 5,
            atRiskGoals: 1,
            overallProgress: 65
        }
    })

    mock.onGet('/goals/templates').reply(200, {
        success: true,
        data: [
            { id: 'mpl1', name: 'High Code Coverage', metricType: 'COVERAGE', targetValue: 90, operator: 'GTE', durationDays: 90 },
            { id: 'mpl2', name: 'Zero Bugs', metricType: 'BUGS_FIXED', targetValue: 0, operator: 'EQ', durationDays: 30 }
        ]
    })

    mock.onGet('/goals/history').reply(200, {
        success: true,
        data: {
            items: mockGoals, // basic mock reuse
            total: mockGoals.length
        }
    })

    mock.onGet('/goals/achievement-rate').reply(200, {
        success: true,
        data: Array.from({ length: 12 }, (_, i) => ({
            month: new Date(new Date().setMonth(new Date().getMonth() - (11 - i))).toLocaleString('default', { month: 'short' }),
            rate: 60 + Math.random() * 40,
            achieved: Math.floor(Math.random() * 5),
            total: 5
        }))
    })

    mock.onGet('/goals/team-comparison').reply(200, {
        success: true,
        data: [
            { teamId: 'team1', teamName: 'Core Platform', totalGoals: 10, achievedGoals: 8, achievementRate: 80 },
            { teamId: 'team2', teamName: 'Backend Services', totalGoals: 8, achievedGoals: 5, achievementRate: 62.5 }
        ]
    })

    mock.onGet('/goals/achievements').reply(200, {
        success: true,
        data: {
            items: [
                { id: 'ach1', title: 'Goal Crusher', description: 'Completed 5 goals in a row', date: new Date().toISOString() }
            ]
        }
    })

    // Generic List
    mock.onGet(/^\/goals(\?.*)?$/).reply(200, {
        success: true,
        data: {
            items: mockGoals,
            total: mockGoals.length,
            page: 1,
            limit: 20
        }
    })

    // Generic Dynamic ID LAST
    mock.onGet(/^\/goals\/[^/?]+(\?.*)?$/).reply((config: any) => {
        const id = config.url?.split('/').pop()?.split('?')[0]
        const goal = mockGoals.find(g => g.id === id) || mockGoals[0]
        return [200, { success: true, data: goal }]
    })


    // --- Debt ---
    mock.onGet('/debt').reply(200, {
        success: true,
        data: {
            items: [
                { id: 'debt1', marker: 'TODO', content: 'Refactor auth logic', filePath: 'src/auth/service.ts', lineNumber: 42, status: 'OPEN', createdAt: new Date().toISOString() },
                { id: 'debt2', marker: 'FIXME', content: 'Potential memory leak', filePath: 'src/components/Chart.tsx', lineNumber: 15, status: 'OPEN', createdAt: new Date().toISOString() }
            ]
        }
    })

    mock.onGet('/debt/hotspots').reply(200, {
        success: true,
        data: [
            { filePath: 'src/legacy/utils.js', debtCount: 15, weightedScore: 85 },
            { filePath: 'src/api/helpers.ts', debtCount: 8, weightedScore: 45 }
        ]
    })

    // --- Email Aliases ---
    mock.onGet('/email-aliases').reply(200, {
        success: true,
        data: [
            { id: 'alias1', email: 'demo+gh@example.com', source: 'GITHUB', isVerified: true, isPrimary: true, addedAt: new Date().toISOString() },
            { id: 'alias2', email: 'demo+work@example.com', source: 'MANUAL', isVerified: false, isPrimary: false, addedAt: new Date().toISOString() }
        ]
    })

    // --- Commits ---
    mock.onGet('/commits').reply((config: any) => {
        const developerId = config.params?.developerId
        const limit = config.params?.limit || 20
        
        const allCommits = [
            { id: 'c1', sha: 'a1b2c3d4e5f6', message: 'feat: Add user authentication flow', authorName: 'Demo User', classification: 'FEATURE', createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), repository: 'frontend-monorepo', linesAdded: 150, linesDeleted: 20 },
            { id: 'c2', sha: 'b2c3d4e5f6g7', message: 'fix: Resolve login redirect issue', authorName: 'Demo User', classification: 'BUGFIX', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), repository: 'auth-service', linesAdded: 25, linesDeleted: 10 },
            { id: 'c3', sha: 'c3d4e5f6g7h8', message: 'refactor: Clean up API handlers', authorName: 'Alice Cooper', classification: 'REFACTOR', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), repository: 'backend-services', linesAdded: 80, linesDeleted: 120 },
            { id: 'c4', sha: 'd4e5f6g7h8i9', message: 'docs: Update API documentation', authorName: 'Bob Smith', classification: 'DOCUMENTATION', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(), repository: 'docs', linesAdded: 200, linesDeleted: 50 },
            { id: 'c5', sha: 'e5f6g7h8i9j0', message: 'test: Add unit tests for auth module', authorName: 'Demo User', classification: 'TEST', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), repository: 'auth-service', linesAdded: 300, linesDeleted: 0 },
            { id: 'c6', sha: 'f6g7h8i9j0k1', message: 'feat: Implement dashboard widgets', authorName: 'Alice Cooper', classification: 'FEATURE', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), repository: 'frontend-monorepo', linesAdded: 450, linesDeleted: 30 },
            { id: 'c7', sha: 'g7h8i9j0k1l2', message: 'fix: Memory leak in data processor', authorName: 'Bob Smith', classification: 'BUGFIX', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(), repository: 'data-pipeline', linesAdded: 15, linesDeleted: 45 },
            { id: 'c8', sha: 'h8i9j0k1l2m3', message: 'chore: Update dependencies', authorName: 'Demo User', classification: 'CHORE', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), repository: 'frontend-monorepo', linesAdded: 500, linesDeleted: 480 },
            { id: 'c9', sha: 'i9j0k1l2m3n4', message: 'feat: Add notification system', authorName: 'Alice Cooper', classification: 'FEATURE', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), repository: 'backend-services', linesAdded: 280, linesDeleted: 20 },
            { id: 'c10', sha: 'j0k1l2m3n4o5', message: 'fix: Fix timezone handling', authorName: 'Bob Smith', classification: 'BUGFIX', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(), repository: 'frontend-monorepo', linesAdded: 35, linesDeleted: 28 }
        ]
        
        return [200, {
            success: true,
            data: {
                items: allCommits.slice(0, limit),
                total: allCommits.length,
                page: 1,
                limit: limit
            }
        }]
    })

    mock.onGet('/commits/stats').reply(200, {
        success: true,
        data: Array.from({ length: 30 }, (_, i) => ({
            date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            count: Math.floor(Math.random() * 20)
        }))
    })

    mock.onGet('/commits/heatmap').reply(200, {
        success: true,
        data: Array.from({ length: 30 }, (_, i) => ({
            date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            value: Math.floor(Math.random() * 4)
        }))
    })

    // --- GitHub ---
    mock.onGet('/github/status').reply(200, {
        success: true,
        data: {
            isConnected: true,
            scopes: ['repo', 'read:user'],
            connectedAt: new Date().toISOString(),
            enabledRepositoriesCount: 5
        }
    })

    mock.onPost('/github/validate').reply((config: any) => {
        const { pat } = JSON.parse(config.data);
        if (!pat || pat.length < 10) {
            return [400, { success: false, message: 'Invalid token format' }];
        }
        return [200, {
            success: true,
            data: {
                valid: true,
                scopes: ['repo', 'read:org', 'admin:repo_hook']
            }
        }];
    });

    mock.onPost('/github/connect').reply(200, {
        success: true,
        data: {
            id: 'gh_conn_1',
            organizationId: 'org1',
            scopes: ['repo', 'read:org', 'admin:repo_hook'],
            connectedAt: new Date().toISOString()
        }
    });

    mock.onDelete('/github/disconnect').reply(200, { success: true });


    // Catch-all for other GitHub repo actions to avoid crashes
    // Note: The mock adapter's fuzzy matching (includes) will catch these
    mock.onPost(/\/github\/repositories\/.*/).reply(200, { success: true })
    mock.onDelete(/\/github\/repositories\/.*/).reply(200, { success: true })
    // --- Alerts ---
    const mockAlerts = [
        {
            id: 'alert1',
            type: 'ANOMALY',
            severity: 'CRITICAL',
            status: 'OPEN',
            title: 'Sudden Spike in Error Rate',
            message: 'Error rate increased by 200% in the last 15 minutes in auth-service.',
            createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
            commit: {
                id: 'c1',
                sha: 'a1b2c3d4e5',
                message: 'feat: New auth logic',
                authorName: 'Alice Cooper',
                linesAdded: 50,
                linesDeleted: 12
            }
        },
        {
            id: 'alert2',
            type: 'THRESHOLD',
            severity: 'HIGH',
            status: 'ACKNOWLEDGED',
            title: 'Low Test Coverage',
            message: 'Test coverage for user-service dropped below 80%.',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
            acknowledgedBy: { id: 'u1', name: 'Bob Smith' },
            acknowledgedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString()
        },
        {
            id: 'alert3',
            type: 'SYSTEM',
            severity: 'MEDIUM',
            status: 'RESOLVED',
            title: 'API Latency Warning',
            message: 'P95 latency exceeded 500ms for GET /api/users.',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
            resolvedBy: { id: 'u2', name: 'Charlie Day' },
            resolvedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
            resolutionNotes: 'Scaled up database replicas.'
        },
        {
            id: 'alert4',
            type: 'ANOMALY',
            severity: 'LOW',
            status: 'OPEN',
            title: 'Unusual Commit Pattern',
            message: 'Large number of file deletions detected in repo-core.',
            createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(), // 10 mins ago
            commit: {
                id: 'c2',
                sha: 'f6g7h8i9j0',
                message: 'chore: Cleanup legacy code',
                authorName: 'Dave Grohl',
                linesAdded: 0,
                linesDeleted: 500
            }
        }
    ]

    mock.onGet(/^\/alerts(\?.*)?$/).reply(200, {
        success: true,
        data: mockAlerts
    })

    mock.onGet(/^\/alerts\/[\w-]+$/).reply((config: any) => {
        const id = config.url?.split('/').pop()?.split('?')[0]
        const alert = mockAlerts.find(a => a.id === id) || mockAlerts[0]
        return [200, { success: true, data: alert }]
    })

    // Actions
    mock.onPost(/^\/alerts\/[\w-]+\/acknowledge$/).reply((config: any) => {
        // extract ID via regex or split. URL is /alerts/alert1/acknowledge
        const parts = config.url?.split('/')
        const id = parts?.[parts.length - 2]
        const alert = mockAlerts.find(a => a.id === id) || mockAlerts[0]
        const updated = { ...alert, status: 'ACKNOWLEDGED', acknowledgedAt: new Date().toISOString() }
        return [200, { success: true, ...updated }]
    })

    mock.onPost(/^\/alerts\/[\w-]+\/resolve$/).reply((config: any) => {
        const parts = config.url?.split('/')
        const id = parts?.[parts.length - 2]
        const alert = mockAlerts.find(a => a.id === id) || mockAlerts[0]
        const data = JSON.parse(config.data || '{}')
        const updated = {
            ...alert,
            status: 'RESOLVED',
            resolvedAt: new Date().toISOString(),
            resolutionNotes: data.resolutionNotes || 'Manual resolution'
        }
        return [200, { success: true, ...updated }]
    })

    // Preferences & Thresholds stub
    mock.onGet('/alerts/preferences').reply(200, { success: true, data: { emailNotifications: true, slackIntegration: false } })
    mock.onPatch('/alerts/preferences').reply(200, { success: true, data: {} })

    mock.onGet('/alerts/thresholds').reply(200, { success: true, data: [] })
    mock.onGet(/^\/alerts\/thresholds\/.+$/).reply(200, { success: true, data: {} })
    mock.onPost('/alerts/thresholds').reply(201, { success: true, data: {} })
    mock.onPatch(/^\/alerts\/thresholds\/.+$/).reply(200, { success: true, data: {} })
    mock.onDelete('/alerts/thresholds').reply(200, { success: true })
    mock.onDelete(/^\/alerts\/thresholds\/.+$/).reply(200, { success: true })




    // --- Coverage ---
    mock.onGet('/coverage').reply(200, {
        success: true,
        data: [
            { id: 'cov1', repositoryId: 'repo1', repositoryName: 'frontend-monorepo', branch: 'main', commitSha: 'a1b2c3d', coverage: 85.5, linesCovered: 1200, linesTotal: 1400, createdAt: new Date().toISOString() },
            { id: 'cov2', repositoryId: 'repo2', repositoryName: 'backend-services', branch: 'main', commitSha: 'e5f6g7h', coverage: 92.3, linesCovered: 2500, linesTotal: 2710, createdAt: new Date().toISOString() }
        ]
    })

    mock.onGet(/\/coverage\/latest\/.*/).reply(200, {
        success: true,
        data: { id: 'cov1', repositoryId: 'repo1', repositoryName: 'frontend-monorepo', branch: 'main', commitSha: 'a1b2c3d', coverage: 85.5, linesCovered: 1200, linesTotal: 1400, createdAt: new Date().toISOString() }
    })

    mock.onGet(/\/coverage\/[^/]+$/).reply(200, {
        success: true,
        data: { id: 'cov1', repositoryId: 'repo1', repositoryName: 'frontend-monorepo', branch: 'main', commitSha: 'a1b2c3d', coverage: 85.5, linesCovered: 1200, linesTotal: 1400, createdAt: new Date().toISOString() }
    })

    mock.onPost('/coverage/upload').reply(200, {
        success: true,
        data: { id: 'cov-new', coverage: 88.0, linesCovered: 1300, linesTotal: 1477 }
    })

    // --- Unmapped Emails ---
    mock.onGet('/admin/unmapped-emails').reply(200, {
        success: true,
        data: [
            { id: 'ue1', email: 'unknown.dev@gmail.com', commitCount: 45, lastCommitAt: new Date().toISOString(), suggestedUser: { id: 'dev1', name: 'Alice Cooper', email: 'alice@example.com' } },
            { id: 'ue2', email: 'contractor@external.com', commitCount: 12, lastCommitAt: new Date(Date.now() - 86400000).toISOString() }
        ]
    })

    mock.onPost(/\/admin\/unmapped-emails\/.*\/map/).reply(200, { success: true })
    mock.onPost(/\/admin\/unmapped-emails\/.*\/ignore/).reply(200, { success: true })

    // --- DQS Explanation ---
    mock.onGet(/\/scores\/dqs\/.*\/explain/).reply(200, {
        success: true,
        data: {
            score: 79,
            breakdown: [
                { feature: 'Code Quality', value: 85, contribution: 25 },
                { feature: 'Test Coverage', value: 72, contribution: 20 },
                { feature: 'Bug Fix Rate', value: 90, contribution: 15 },
                { feature: 'Review Participation', value: 65, contribution: 10 },
                { feature: 'Documentation', value: 80, contribution: 9 }
            ],
            recommendations: [
                'Increase test coverage in auth module',
                'Participate in more code reviews',
                'Add documentation for new APIs'
            ]
        }
    })

    // --- SQS Scores ---
    mock.onGet(/\/scores\/sqs\/[^/]+$/).reply(200, {
        success: true,
        data: {
            id: 'sqs1',
            projectId: 'proj1',
            score: 82,
            modelVersion: '1.0.0',
            calculatedAt: new Date().toISOString()
        }
    })

    mock.onGet(/\/scores\/sqs\/.*\/history/).reply(200, {
        success: true,
        data: Array.from({ length: 30 }, (_, i) => ({
            date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            value: 75 + Math.random() * 15
        }))
    })

    mock.onGet(/\/scores\/sqs\/.*\/risks/).reply(200, {
        success: true,
        data: [
            { path: 'src/legacy/utils.js', riskLevel: 'HIGH', score: 35, reasons: ['High complexity', 'Low test coverage', 'Many dependencies'] },
            { path: 'src/api/handlers.ts', riskLevel: 'MEDIUM', score: 55, reasons: ['Moderate complexity', 'Some code duplication'] },
            { path: 'src/auth/service.ts', riskLevel: 'LOW', score: 78, reasons: ['Minor code smells'] }
        ]
    })

    mock.onGet('/scores/me').reply(200, {
        success: true,
        data: {
            dqs: 79,
            dqsTrend: 5,
            rank: 12,
            totalDevelopers: 156
        }
    })

    mock.onPost('/scores/recalculate').reply(200, {
        success: true,
        data: { status: 'QUEUED', estimatedTime: '2 minutes' }
    })

    // --- Teams Leaderboard ---
    mock.onGet('/teams/leaderboard').reply(200, {
        success: true,
        data: [
            { id: 'team1', name: 'Core Platform', avgDqs: 88, memberCount: 5, totalCommits: 450 },
            { id: 'team2', name: 'Frontend', avgDqs: 92, memberCount: 8, totalCommits: 380 },
            { id: 'team3', name: 'Mobile', avgDqs: 85, memberCount: 4, totalCommits: 220 }
        ]
    })

    // --- Team Members ---
    mock.onGet(/\/teams\/[^/]+\/members/).reply(200, {
        success: true,
        data: [
            { id: 'tm1', userId: 'dev1', user: { id: 'dev1', name: 'Alice Cooper', email: 'alice@example.com', avatarUrl: '' }, role: 'LEAD', joinedAt: new Date().toISOString() },
            { id: 'tm2', userId: 'dev2', user: { id: 'dev2', name: 'Bob Smith', email: 'bob@example.com', avatarUrl: '' }, role: 'MEMBER', joinedAt: new Date().toISOString() },
            { id: 'tm3', userId: 'dev3', user: { id: 'dev3', name: 'Charlie Brown', email: 'charlie@example.com', avatarUrl: '' }, role: 'MEMBER', joinedAt: new Date().toISOString() }
        ]
    })

    mock.onPost(/\/teams\/[^/]+\/members/).reply(200, { success: true })
    mock.onDelete(/\/teams\/[^/]+\/members\/.*/).reply(200, { success: true })
    mock.onPatch(/\/teams\/.*/).reply(200, { success: true })
    mock.onDelete(/\/teams\/[^/]+$/).reply(200, { success: true })

    // --- Project Repositories ---
    mock.onGet(/\/projects\/[^/]+\/repositories/).reply(200, {
        success: true,
        data: [
            { id: 'repo1', name: 'frontend-monorepo', fullName: 'org/frontend-monorepo', isEnabled: true },
            { id: 'repo2', name: 'backend-services', fullName: 'org/backend-services', isEnabled: true }
        ]
    })

    mock.onPost('/projects').reply(200, {
        success: true,
        data: { id: 'proj-new', name: 'New Project', description: 'Newly created project', status: 'active' }
    })

    mock.onPatch(/\/projects\/.*/).reply(200, { success: true })
    mock.onDelete(/\/projects\/[^/]+$/).reply(200, { success: true })

    // --- GitHub Sync ---
    mock.onPost('/github/sync').reply(200, {
        success: true,
        data: { status: 'SYNCING', message: 'Sync started for all repositories' }
    })

    mock.onGet(/\/github\/repositories\/[^/]+$/).reply(200, {
        success: true,
        data: { id: 'repo1', name: 'frontend-monorepo', fullName: 'org/frontend-monorepo', private: true, htmlUrl: 'https://github.com/org/frontend-monorepo', language: 'TypeScript', stars: 12, forks: 5, defaultBranch: 'main', isEnabled: true, lastSyncAt: new Date().toISOString() }
    })

    mock.onPost(/\/github\/repositories\/[^/]+\/enable/).reply(200, { success: true })
    mock.onPost(/\/github\/repositories\/[^/]+\/disable/).reply(200, { success: true })
    mock.onPost(/\/github\/repositories\/[^/]+\/sync/).reply(200, { success: true, data: { status: 'SYNCING' } })

    // --- Invitations ---
    mock.onPost('/organizations/invitations').reply(200, {
        success: true,
        data: { id: 'inv-new', email: 'newuser@example.com', role: 'DEVELOPER', status: 'PENDING', createdAt: new Date().toISOString(), expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() }
    })

    mock.onPost(/\/organizations\/invitations\/.*\/resend/).reply(200, { success: true })
    mock.onDelete(/\/organizations\/invitations\/.*/).reply(200, { success: true })

    // --- Organization Members Update/Delete ---
    mock.onPatch(/\/organizations\/members\/.*/).reply(200, { success: true })
    mock.onDelete(/\/organizations\/members\/.*/).reply(200, { success: true })

    // --- Sprint Create/Update/Delete ---
    mock.onPost('/sprints').reply(200, {
        success: true,
        data: { id: 'sprint-new', name: 'New Sprint', status: 'PLANNED', startDate: new Date().toISOString(), endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString() }
    })

    mock.onPatch(/\/sprints\/.*/).reply(200, { success: true })
    mock.onDelete(/\/sprints\/[^/]+$/).reply(200, { success: true })

    // --- Release Create/Update ---
    mock.onPost('/releases').reply(200, {
        success: true,
        data: { id: 'rel-new', version: 'v2.0.0', name: 'New Release', status: 'PLANNING', targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() }
    })

    mock.onGet(/\/releases\/[^/]+$/).reply(200, {
        success: true,
        data: { id: 'rel1', version: 'v1.2.0', name: 'Winter Update', status: 'RELEASED', targetDate: new Date().toISOString(), completedAt: new Date().toISOString(), description: 'Major winter release with new features', sprints: [] }
    })

    mock.onPatch(/\/releases\/.*/).reply(200, { success: true })
    mock.onDelete(/\/releases\/[^/]+$/).reply(200, { success: true })

    // --- Goals Create/Update/Delete ---
    mock.onPost('/goals').reply(200, {
        success: true,
        data: { id: 'goal-new', title: 'New Goal', status: 'NOT_STARTED', progress: 0, createdAt: new Date().toISOString() }
    })

    mock.onPatch(/\/goals\/[^/]+$/).reply(200, { success: true })
    mock.onDelete(/\/goals\/[^/]+$/).reply(200, { success: true })

    // --- Notifications ---
    mock.onGet('/notifications').reply(200, {
        success: true,
        data: [
            { id: 'n1', type: 'ALERT', title: 'New Alert', message: 'Critical issue detected', isRead: false, createdAt: new Date().toISOString() },
            { id: 'n2', type: 'GOAL', title: 'Goal Achieved', message: 'You achieved your coverage goal!', isRead: true, createdAt: new Date(Date.now() - 86400000).toISOString() }
        ]
    })

    mock.onPatch(/\/notifications\/.*\/read/).reply(200, { success: true })
    mock.onPost('/notifications/read-all').reply(200, { success: true })

    // --- Reports ---
    const mockReports = [
        {
            id: 'r1',
            name: 'Q1 Developer Metrics',
            type: 'DEVELOPER_METRICS',
            format: 'PDF',
            status: 'COMPLETED',
            repositoryId: undefined,
            dateRangeStart: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
            dateRangeEnd: new Date().toISOString(),
            fileSize: 1024 * 1024 * 2.5, // 2.5 MB
            downloadUrl: '#',
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 5000).toISOString()
        },
        {
            id: 'r2',
            name: 'Weekly Team Status',
            type: 'TEAM_METRICS',
            format: 'CSV',
            status: 'COMPLETED',
            repositoryId: undefined,
            dateRangeStart: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            dateRangeEnd: new Date().toISOString(),
            fileSize: 1024 * 50, // 50 KB
            downloadUrl: '#',
            createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000 + 2000).toISOString()
        },
        {
            id: 'r3',
            name: 'Project Coverage Analysis',
            type: 'COVERAGE_REPORT',
            format: 'PDF',
            status: 'FAILED',
            repositoryId: 'repo1',
            dateRangeStart: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
            dateRangeEnd: new Date().toISOString(),
            errorMessage: 'Timeout while generating coverage map',
            createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
        }
    ]

    mock.onGet('/reports').reply(200, { success: true, data: mockReports })

    // Create Report
    mock.onPost('/reports').reply((config: any) => {
        const data = JSON.parse(config.data)
        const newReport = {
            id: `r${Date.now()}`,
            name: data.name,
            type: data.type,
            format: data.format,
            status: 'GENERATING',
            repositoryId: data.repositoryId || undefined,
            dateRangeStart: data.dateRangeStart,
            dateRangeEnd: data.dateRangeEnd,
            createdAt: new Date().toISOString()
        }
        return [201, { success: true, data: newReport }]
    })

    // Retry Report
    mock.onPost(/^\/reports\/[^/]+\/retry$/).reply((config: any) => {
        return [200, { success: true, data: { status: 'GENERATING' } }]
    })

    // Delete Report
    mock.onDelete(/^\/reports\/[^/]+$/).reply(200, { success: true })

}
