
// Mock data for demonstration purposes when Firebase is not connected

export const mockIssues = [
    {
        id: 'mock_1',
        title: 'Garbage pile near central park',
        description: 'Large accumulation of plastic and waste near the south entrance of the park. Smelling bad.',
        category: 'sanitation',
        status: 'new',
        location: { lat: 28.6139, lng: 77.2090 }, // Delhi
        createdAt: { toDate: () => new Date('2023-10-25') },
        imageUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=300&h=200'
    },
    {
        id: 'mock_2',
        title: 'Broken Streetlight',
        description: 'Streetlight pole #45 is flickering and causing visibility issues at night.',
        category: 'infrastructure',
        status: 'resolved',
        location: { lat: 28.6129, lng: 77.2295 },
        createdAt: { toDate: () => new Date('2023-10-20') }
    },
    {
        id: 'mock_3',
        title: 'Water logging on MG Road',
        description: 'Heavy water logging blocking traffic after recent rains.',
        category: 'infrastructure',
        status: 'in-progress',
        location: { lat: 28.6200, lng: 77.2100 },
        createdAt: { toDate: () => new Date('2023-10-26') }
    },
    {
        id: 'mock_4',
        title: 'Noise Pollution from Factory',
        description: 'Loud machinery noise late at night violating regulations.',
        category: 'pollution',
        status: 'new',
        location: { lat: 28.6250, lng: 77.2150 },
        createdAt: { toDate: () => new Date('2023-10-27') }
    },
    {
        id: 'mock_5',
        title: 'Stray Cattle Hazard',
        description: 'Herd of cows blocking the main highway.',
        category: 'civic',
        status: 'unadopted',
        location: { lat: 28.6000, lng: 77.2000 },
        createdAt: { toDate: () => new Date('2023-10-24') }
    }
];

export const mockNGOs = [
    {
        id: 'ngo_1',
        name: 'Clean City Foundation',
        categories: ['sanitation', 'pollution'],
        serviceArea: { center: { lat: 28.6139, lng: 77.2090 }, radius: 10 }
    }
];
