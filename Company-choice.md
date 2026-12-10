#I choose Brasaland for the following reasons:

1. The operations area is what interests me the most. I would like to create an inventory management system that displays not only current inventory, but also other data such as price histories, and that sends alerts when stock is low. Making all of that system work together is very interesting to me, as is learning how AI and automation can help in this area.

2. Another aspect I want to learn is how to collect data from each department: from defining the requirements of each area and designing the data pipelines, to seeing everything working together and reaching the dashboards.

3. I have also been very interested in the integration of all these systems, from inventory, purchasing and suppliers to marketing, to then generate an automatic report for the company's CEO, or for the CEO themselves to review the current status of each department and see their metrics. This is something I want to learn to design and build.

4. I believe the ability to scale a business is extremely important. All these integration, automation and AI tools, along with the standardization of information and processes, make scaling much easier than doing everything manually and without the right tools.

I loved the other options just as much, but the operational and data-gathering side of Brasaland caught my attention more because of the applications it could have in sectors I'm interested in.

##AI SUGGESTION

These are some ideas of agents that could be implemented:

1. Recipe Knowledge Agent
Answers kitchen staff questions about recipes, procedures and standards, using RAG on the training knowledge base. Cites the source, responds in the user's language, and escalates to a human when there is no reliable information or the topic is sensitive (allergens).

2. Onboarding Tutor Agent
Guides new staff through their itinerary, applies brief assessments to detect what needs reviewing, keeps track of their progress, and notifies the supervisor when they complete a stage or get stuck.

3. Department Analytics Agent
Natural language assistant that collects metrics from the central API and pipelines, generates summaries by area, and offers insights and recommendations with real data. Each figure indicates its source and date, and each manager only sees their area.

4. Executive Insights Agent
Consolidates the Department Analytics Agent's summaries into a global view of the chain (USD and COP), answers natural language questions, and sends the weekly report every Monday at 7:00 AM with data-backed recommendations.

5. Loyalty & Personalization Agent
Within the customer app, proposes personalized promotions based on customer behavior and loyalty points. Uses a catalog of offers approved by Marketing, respects data consent, and limits sending frequency.

6. Customer Support Agent (Tier 1)
Resolves basic inquiries and escalates complex or sensitive cases to a human, along with the conversation history. Tags contact reasons to generate insights about app performance.

Common foundation: The Recipe Knowledge Agent and Onboarding Tutor Agent share the same knowledge base. The Department Analytics Agent and Executive Insights Agent share the central API, and the latter is fed by the summaries from the former.
