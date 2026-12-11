/* GrabEat's visitor-facing answers. Update service details here as they are announced. */
const GrabEatAnswers = (() => {
  'use strict';

  const links = {
    how: {label: 'See how ordering works', href: '#how-it-works', slide: 'how-it-works'},
    app: {label: 'View app availability', href: '#get-the-app', slide: 'get-the-app'},
    contact: {label: 'Contact GrabEat', href: '#contact'},
    privacy: {label: 'Read the privacy notice', href: 'privacy.html'},
    terms: {label: 'Read the website terms', href: 'terms.html'},
  };

  function storeAnswer({android, ios}, query) {
    const wantsAndroid = /\b(android|google|play store|samsung|oneplus|tecno|infinix)\b/.test(query);
    const wantsIos = /\b(iphone|ipad|ios|apple|app store)\b/.test(query);
    if (wantsIos && !wantsAndroid) {
      return ios ? 'The iPhone app is available. Open Get the app and choose the App Store.'
        : 'The iPhone app is coming to the App Store. Its official download link will appear in Get the app when the listing goes live.';
    }
    if (wantsAndroid && !wantsIos) {
      return android ? 'The Android app is available. Open Get the app and choose Google Play.'
        : 'The Android app is coming to Google Play. Its official download link will appear in Get the app when the listing goes live.';
    }
    if (android && ios) return 'GrabEat is available on Google Play and the App Store. Open Get the app and choose your store.';
    if (android) return 'GrabEat is available on Google Play. The iPhone release is still coming. Get the app has the latest links.';
    if (ios) return 'GrabEat is available on the App Store. The Android release is still coming. Get the app has the latest links.';
    return 'GrabEat is coming to Google Play for Android and the App Store for iPhone. Both listings are still marked “Coming soon.” You’ll find the official links in Get the app when they go live.';
  }

  function contactAnswer({contactEmail, contactChannels}, query) {
    if (/\bsnapchat\b/.test(query)) {
      if (contactChannels.includes('Snapchat')) return 'Open Snapchat under Contact to visit GrabEat’s official profile.';
      return 'GrabEat hasn’t linked its Snapchat profile.' + (contactEmail ? ' You can reach support through the Gmail icon under Contact.' : '');
    }
    if (contactEmail) return 'You can reach GrabEat support at ' + contactEmail + '.';
    if (contactChannels.length) return 'You can reach the GrabEat team through ' + contactChannels.join(' or ') + '. Open Contact below for the official details.';
    return 'You can ask a question about GrabEat in this chat. The Contact section lists the team’s contact channels.';
  }

  const topics = {
    about: {
      question: 'What is GrabEat?',
      examples: 'what does grabeat do|how does grabeat work|why should i use grabeat|why should i choose grabeat|what is the meaning of grabeat|wetin be grabeat|tell me about grabeat|who is grabeat for|what is this service|what is your aim|what is your mission|how does grabeat help students|what is grab eat all about',
      signal: /^(?:about )?grabeat$|\b(?:what is|tell me about|explain|what does) grabeat(?: all about| about| do)?$|\b(?:mission|purpose of grabeat)\b/,
      answer: 'GrabEat brings campus kitchens, students and riders together. Students pick a meal from a nearby vendor, choose a campus drop-off point and meet a rider there with their food.',
      links: ['how'], next: ['coverage', 'order', 'vendor'],
    },
    order: {
      question: 'How do I order a meal?',
      examples: 'how does ordering work|how can i buy food|place an order|what steps do i take to order|how do i use grabeat|i am hungry|i want to buy lunch|how does delivery work|add meals to my cart|can i get food here|order through the website|order through whatsapp|buy something to eat|can you order for me|how e dey work|how i go order food|how i fit order food',
      signal: /\b(?:place|make|put in) (?:an?|my|the) (?:first )?order\b|\bhow (?:do|can|should|to|i go|does) (?:i |we |someone |grabeat )?(?:order|ordering|buy food|delivery work)\b|\b(?:hungry|my cart|order through|order via)\b/,
      answer: 'When ordering opens, choose a campus kitchen in the GrabEat app, add a meal to your cart and select your drop-off point. Review the full price, confirm the order and meet your rider at the spot you picked.',
      links: ['how'], next: ['menu', 'dropoff', 'fees'],
    },
    launch: {
      question: 'When will ordering open?',
      examples: 'when are you launching|can i order now|are you live yet|can i use it today|is grabeat available now|is grabeat already operating|when will you start|what date does the pilot begin|when are you coming to my campus|is there a waiting list|sign up for the waitlist|notify me when the app launches|can i get a launch email|email me when grabeat is available|is it out yet|are orders open now|are you taking orders yet',
      signal: /\b(?:launch date|release date|launching|launch email|notify me when|waitlist|waiting list|order (?:meals? |food )?(?:right )?(?:now|today)|live yet|go live|ordering open|taking orders|accepting orders|pilot (?:start|date|begin))\b|\bwhen (?:are|is|will|does|do) (?:you|grabeat|ordering|deliveries) (?:be available|come|coming|launch|open|start|arrive)\b/,
      answer: 'GrabEat hasn’t announced an ordering start date. Open Get the app and choose “Notify me when the app launches” to join the email list.',
      links: ['app'], next: ['stores', 'coverage', 'order'],
    },
    stores: {
      question: 'Where can I get the app?',
      examples: 'when can i download grabeat|how can i install it|is the app available|is it on iphone|what about android|does it work on ios|apple app store|playstore|google play|download link|what phones are supported|can i get the apk|do you have an app|where do i download the app',
      signal: /\b(?:download|install|android|iphone|ipad|ios|samsung|oneplus|tecno|infinix|apk|google play|play store|app store|get the app)\b/,
      answer: storeAnswer, links: ['app'], next: ['launch', 'account', 'order'],
    },
    appPrice: {
      question: 'Is the app free to download?',
      examples: 'how much does the app cost|do i pay to install it|app download price|how much is the app|subscription price for the app',
      signal: /\b(?:free|pay|charge|price|cost)\b.{0,25}\b(?:download|install)\b|\b(?:app|download)\b.{0,18}\b(?:free|cost|price)\b/,
      answer: 'The official store listing is where to check the app’s download price. Food, service and delivery charges are shown separately when you review an order.',
      links: ['app'], next: ['stores', 'fees'],
    },
    coverage: {
      question: 'Which campuses do you serve?',
      examples: 'where do you deliver|which university is first|are you at my school|where is grabeat based|where is the pilot|what cities are covered|are you in my city|which locations do you cover|do you operate in my area|can my school join|is my college supported|where are you available|which campus is first|do you deliver to my campus',
      signal: /\b(?:university|universities|colleges?|(?:my|our|which|what|this) (?:school|campus)|campuses|coverage|cities)\b|\bwhere (?:do|does|will) (?:you|grabeat) (?:deliver|operate)\b/,
      answer: 'When ordering opens, the app will list participating campuses. Select your campus to see its available hostels and meeting points.',
      next: ['dropoff', 'launch', 'order'],
    },
    dropoff: {
      question: 'Can I get food at my hostel?',
      examples: 'where will i meet my rider|can you deliver to my hostel|can you bring it to my dorm|deliver to my room|my hostel is block b|can i choose a different hall|where can i receive my food|what are the zones|deliver off campus|can i get it at the gate|which hostels are covered|can you come to my lecture hall|is there room to room delivery',
      signal: /\b(?:hostels?|dorms?|rooms?|blocks?|halls?|gates?|dropoffs?|off campus|zones?|meeting point)\b|\bmeet (?:my|the|your) rider\b/,
      answer: 'When ordering opens on your campus, checkout will show the hostels and meeting points available for your order. Choose the spot where you’d like to meet your rider.',
      next: ['coverage', 'eta', 'order'],
    },
    menu: {
      question: 'What food can I order?',
      examples: 'show me the menu|what meals do you have|can i get jollof rice|can i order a burger|what can i eat|what food is available|do you sell breakfast|what dishes are there|wetin i fit chop|what is on the menu|do you sell drinks|can i get snacks',
      signal: /\b(?:foods|jollof|rice|burgers?|chicken|snacks?|drinks?|breakfast|lunch menu|dinner menu|dishes|what food|what meals|your menu|the menu)\b/,
      answer: 'The app preview shows jollof rice and a classic burger. When ordering opens, browse the menu of a campus kitchen to see what that vendor is actually serving that day.',
      next: ['kitchens', 'prices', 'ingredients'],
    },
    kitchens: {
      question: 'Which kitchens can I order from?',
      examples: 'which vendors are on grabeat|what restaurants are available|show me the cafes|is my favourite kitchen listed|which food spots|vendor list|participating restaurants|where is my favourite restaurant|do you have papa rimz|can i order from ajis',
      signal: /\b(?:which|what|list of|participating|available|nearby) (?:food )?(?:vendors?|cafes?|restaurants?|kitchens?)\b|\b(?:vendor list|restaurants|cafes|ajis|papa rimz|quick fix|yerwa chow|streatz)\b/,
      answer: 'Select your campus in the app when ordering opens. You’ll see the participating kitchens there and which meals each kitchen is taking orders for.',
      next: ['menu', 'vendor', 'coverage'],
    },
    availability: {
      question: 'What if a kitchen is closed?',
      examples: 'my vendor is offline|food sold out|my favourite meal is unavailable|why is a kitchen not accepting orders|restaurant is closed|out of stock|can i buy from an unavailable vendor',
      signal: /\b(?:sold out|out of stock|offline|unavailable (?:meal|vendor|kitchen)|(?:vendor|restaurant|kitchen) (?:is )?closed)\b/,
      answer: 'Vendors can update their menus and availability. When you order, choose a kitchen that is accepting orders and select a meal it currently lists.',
      next: ['kitchens', 'menu', 'hours'],
    },
    ingredients: {
      question: 'Can I check meal ingredients?',
      examples: 'does this dish contain nuts|do you have vegetarian food|is the chicken halal|is there vegan food|can i request less pepper|what about food allergies|can i customise a meal|do you have gluten free meals',
      signal: /\b(?:allerg\w*|ingredients?|nuts?|peanuts?|vegan|vegetarian|halal|gluten|dairy|pepper|spicy|dietary|customi[sz]e)\b/,
      answer: 'Each kitchen chooses its own recipes. For an allergy, dietary requirement or ingredient change, confirm the specific dish with the kitchen before ordering. The preview menu shows examples only.',
      next: ['menu', 'kitchens'],
    },
    fees: {
      question: 'How much is delivery?',
      examples: 'what are your fees|how much do you charge|how much to bring food to my hostel|how much will i pay for delivery|are there extra charges|is delivery free|transport fare|how much is the service fee|how is the total calculated|are there hidden fees|how much be delivery|how much is shipping',
      signal: /\b(?:fees?|service charge|delivery (?:price|cost|charge|rate|fare)|cost of delivery|free delivery|delivery free|extra charges?|charge extra|total at checkout|shipping|transport fare)\b|\bhow much\b.{0,45}\b(?:deliver\w*|transport|hostel)\b/,
      answer: 'When ordering opens, you’ll see the meal price, delivery fee and service fee before you confirm. The amount for your chosen drop-off point will be shown at checkout.',
      next: ['payment', 'prices', 'minimum'],
    },
    prices: {
      question: 'How much are the meals?',
      examples: 'how much is jollof rice|how much is a burger|are meals expensive|what does food cost|how much does a meal cost|where are menu prices|who sets the food price',
      signal: /\b(?:meal|food|menu) prices?\b|\b(?:how much|price|cost)\b.{0,28}\b(?:jollof|rice|burger|chicken|meals?|food)\b/,
      answer: 'Each vendor lists the price of its meals. The phone preview uses sample prices. When ordering opens, use the vendor’s menu for the current price and checkout for the full delivered total.',
      next: ['fees', 'menu', 'payment'],
    },
    minimum: {
      question: 'Is there a minimum order?',
      examples: 'what is the smallest order|minimum spend|can i buy just one item|maximum order amount|order limit',
      signal: /\b(?:minimum|maximum|smallest order|order limit)\b/,
      answer: 'GrabEat has yet to announce a minimum order amount. Check your cart for any order requirements when ordering opens.',
      next: ['fees', 'order'],
    },
    offers: {
      question: 'Are there student discounts?',
      examples: 'any promo codes|first order offer|coupons|do you have referrals|is there a loyalty programme|discount for students|special offers|can i get a voucher',
      signal: /\b(?:discounts?|promos?|promotions?|coupons?|referrals?|vouchers?|loyalty|deals?)\b/,
      answer: 'GrabEat has yet to announce a student discount, referral programme or launch code. When ordering opens, check the price shown at checkout for any offer that applies.',
      next: ['prices', 'fees'],
    },
    payment: {
      question: 'How can I pay?',
      examples: 'what payment methods do you accept|pay by bank transfer|can i pay cash on delivery|do you accept cards|which payment gateway|can i pay with monnify|do i pay the rider|payment options|how do i pay for my meal|how i go pay',
      signal: /\b(?:cash|cards?|transfers?|monnify|payment (?:methods?|options?|gateway)|how (?:can|do|to|should) (?:i |we )?pay|pay (?:for|with|by|on delivery))\b/,
      answer: 'GrabEat plans to use Monnify for payments. At checkout, choose one of the methods shown for your order and review the full amount. Specific options such as cash on delivery are still to be confirmed.',
      next: ['fees', 'paymentIssue', 'order'],
    },
    paymentIssue: {
      question: 'What if my payment fails?',
      examples: 'payment failed|i was charged twice|i was debited but my order failed|i paid and got no confirmation|money left my account|payment pending|no payment receipt|duplicate transaction|my transfer did not go through',
      signal: /\b(?:debit(?:ed)?|charged twice|double charge|duplicate (?:payment|charge|transaction)|payment (?:failed|fails|pending|issue)|failed (?:transfer|payment)|paid.{0,22}(?:twice|no confirmation)|receipt)\b/,
      answer: 'Check your order confirmation and the payment status before trying again. If money has left your account, keep the order and transaction references for the official support team. This chat can explain the steps but has no access to transactions.',
      links: ['contact'], next: ['refund', 'contact'],
    },
    eta: {
      question: 'How long does delivery take?',
      examples: 'what is the delivery time|how fast is delivery|how many minutes does it take|when will my food arrive|how long will i have to wait|how quickly can i get lunch|estimated arrival time|wetin be delivery time',
      signal: /\b(?:how (?:fast|quickly)|how (?:many|much) (?:minutes|time)|delivery time|eta|arrival time|how long .{0,22}(?:deliver|take|rider|food)|when will (?:my|the) (?:food|meal|order) arrive|what time .{0,28}(?:rider|food|meal) (?:reach|arrive)|deliver\w* in \d+ (?:mins?|minutes?))\b/,
      answer: 'Delivery time depends on how long the kitchen takes to prepare your meal and how far your rider travels to your drop-off point. GrabEat has yet to publish a standard delivery time.',
      next: ['dropoff', 'tracking', 'hours'],
    },
    hours: {
      question: 'What are the delivery hours?',
      examples: 'are you open at night|what time do you close|when do you close|can i order on sunday|do you deliver on weekends|are you open 24 hours|do you operate at midnight|is it open right now|when are the kitchens open',
      signal: /\b(?:hours|24 7|24h|midnight|late night|at night|weekends?|sundays?|saturdays?|opening times|what time (?:do|does) .{0,12}(?:open|close))\b/,
      answer: 'Once ordering opens on your campus, check the app to see which kitchens are accepting orders at the time you want to eat.',
      next: ['launch', 'availability'],
    },
    tracking: {
      question: 'How do I check my order?',
      examples: 'where is my order|can i track my rider|order status|has my food arrived|when will my rider arrive|where is my food|did the vendor confirm my order|did my order go through|live tracking|where is my rider|can you look up my order',
      signal: /\b(?:track(?:ing)?|where is my (?:order|rider|food|meal)|order status|my order status|look up my order|live map|check my order)\b/,
      answer: 'Once ordering is available, open Orders in the GrabEat app and select your order to check its details. This website chat has no access to individual orders or a rider’s live location.',
      next: ['eta', 'issue', 'contact'],
    },
    change: {
      question: 'Can I change or cancel an order?',
      examples: 'how do i cancel my order|i chose the wrong hostel|can i change my address|edit my order|remove an item after checkout|can i change the dropoff|i want to cancel|delivery to a different address after ordering',
      signal: /\b(?:cancel(?:lation)?|amend|edit my order|wrong (?:hostel|address)|change (?:my |the )?(?:address|dropoff|order|hostel))\b/,
      answer: 'Double-check the meal and drop-off point before confirming. For an order already placed, check its details in the app and use the available support channel. The team has yet to publish cancellation deadlines or change rules.',
      links: ['terms'], next: ['refund', 'tracking', 'contact'],
    },
    refund: {
      question: 'How do refunds work?',
      examples: 'how do i get a refund|can i get my money back|who handles reimbursements|can an order be refunded|how long does a refund take',
      signal: /\b(?:refunds?|refunded|money back|reimburse\w*)\b/,
      answer: 'GrabEat’s refund policy and timelines are still being prepared for launch. If you have a payment issue, keep the order reference and payment confirmation for support to review.',
      links: ['terms', 'contact'], next: ['paymentIssue', 'change'],
    },
    issue: {
      question: 'What if something is wrong with my order?',
      examples: 'my food is late|my order never arrived|i received the wrong meal|an item is missing|my order was damaged|my rider is late|my food spilled|how do i report a complaint|missing food|my rider did not show up|food was cold|incomplete order',
      signal: /\b(?:late (?:order|delivery|rider)|(?:rider|food|order|meal|delivery) (?:is |was )?(?:late|delayed)|missing|wrong (?:food|meal|item|order)|never arrived|did not arrive|damaged|spilled|cold food|complaints?|incomplete order)\b/,
      answer: 'Keep the order reference and note what happened, including which item was missing or incorrect. Check the order details in the app and contact GrabEat support with those details so the team can review the order.',
      links: ['contact'], next: ['tracking', 'refund'],
    },
    account: {
      question: 'How do I get started as a student?',
      examples: 'how do i create a customer account|how do i register as a student|can students sign up|customer signup|make an account|do i need to sign up|how do i set up my profile|do i need student id|who can order',
      signal: /\b(?:customer account|student account|student id|(?:customer|student) sign ?up|(?:register|sign up) as a (?:student|customer)|create (?:an? |my )?account|my profile)\b/,
      answer: 'When the app opens to students, use the customer sign-up, select your campus and add your delivery details. Then browse the kitchens available for your location.',
      links: ['app'], next: ['stores', 'coverage', 'order'],
    },
    login: {
      question: 'What if I can’t sign in?',
      examples: 'i forgot my password|i am locked out|login problem|reset my password|my account will not open|help logging in|cannot sign in with apple',
      signal: /\b(?:password|log ?in|sign in|locked out|logging in)\b/,
      answer: 'For an app account, use the sign-in or account recovery options shown in the app. If you still need help, check Contact for the team’s available channels. Keep passwords and sign-in codes out of the chat.',
      links: ['contact'], next: ['account', 'stores'],
    },
    vendor: {
      question: 'How can I join as a vendor?',
      examples: 'how can my restaurant join|i own a cafe|i sell food|i want to sell meals|list my kitchen|vendor registration|become a restaurant partner|how to onboard a vendor|can i sell my food|register my business|i be food seller|can my restaurant partner with you',
      signal: /\b(?:my (?:restaurant|cafe|kitchen|food business)|(?:own|run|operate|start) (?:a|an) (?:kitchen|cafe|restaurant|canteen)|sell (?:my |our )?(?:food|meals)|food seller|vendor (?:registration|application)|(?:as a|be a|become a|join as a) (?:vendor|seller)|restaurant partner)\b/,
      answer: 'Campus cafés and food vendors can list meals, set their availability and confirm incoming orders. If you run a kitchen, contact GrabEat support to ask about joining on your campus.',
      links: ['contact'], next: ['vendorTools', 'coverage', 'launch'],
    },
    vendorTools: {
      question: 'How do vendors manage orders?',
      examples: 'how do i update my menu|can a vendor go offline|who confirms the order|how do kitchens set availability|how does a vendor use grabeat|how do i pause orders|how do i list menu items',
      signal: /\b(?:my menu|manage (?:my )?(?:menu|orders)|pause orders|set (?:my )?availability|vendor dashboard|vendors? (?:manage|confirm)|update (?:the |my )?menu)\b/,
      answer: 'Vendors list their meals, update their availability and confirm orders when they’re ready to prepare them. A rider then picks up the confirmed order and takes it to the student’s selected drop-off point.',
      next: ['vendor', 'availability', 'riderRole'],
    },
    vendorFees: {
      question: 'What are the fees for vendors?',
      examples: 'what commission do restaurants pay|how much does it cost to list my kitchen|how are vendors paid|vendor payout|merchant settlement|how much will it cost me to sell food|is there a vendor registration fee',
      signal: /\b(?:vendor|merchant|restaurant|kitchen)s?\b.{0,24}\b(?:fees?|paid|payouts?|settlements?|earn\w*|commission)\b|\b(?:commission|payouts?|fees?|earn\w*|cost to (?:register|join))\b.{0,25}\b(?:vendor|merchant|restaurant|kitchen)s?\b/,
      answer: 'GrabEat will share joining costs, commission and payout arrangements with participating kitchens during onboarding. The team has yet to publish those terms.',
      links: ['contact'], next: ['vendor', 'vendorTools'],
    },
    rider: {
      question: 'How can I become a rider?',
      examples: 'rider registration|where can i apply to deliver|join the delivery team|i want to ride for grabeat|how do i sign up as a rider|can i work as a dispatcher|can students be riders|do i need a bike|rider requirements|apply as a driver|i get bike i wan deliver|i want to work as a delivery rider',
      signal: /\b(?:ride for|rider (?:application|registration|requirements|sign ?up|job)|(?:as a|be a|become a|join as a) (?:dispatch )?(?:rider|driver|dispatcher)|need a (?:bike|bicycle)|join the delivery team)\b/,
      answer: 'GrabEat riders collect confirmed meals from vendors and deliver them to campus drop-off points. Interested in riding? Check Contact for official recruitment updates. Public application details, requirements and shifts are still to be announced.',
      links: ['contact'], next: ['earnings', 'riderRole', 'coverage'],
    },
    riderRole: {
      question: 'What does a rider do?',
      examples: 'who brings my food|who delivers the food|who picks up my order|what are a riders duties|how do riders work|what happens after a kitchen confirms|can i meet the rider',
      signal: /\b(?:who (?:brings|delivers|picks up)|what (?:does a rider|do riders) do|rider duties)\b/,
      answer: 'The rider collects a confirmed order from the kitchen, brings it to the student’s selected campus drop-off point and hands it over there.',
      next: ['dropoff', 'rider', 'tracking'],
    },
    earnings: {
      question: 'How are riders paid?',
      examples: 'how much do riders earn|what is the rider payout|will i get paid as a rider|driver salary|pay per delivery|how much can i make delivering|how much does a rider get paid|rider earnings',
      signal: /\b(?:earn(?:ings)?|salary|payouts?|rider pay|riders? (?:get )?paid|pay per delivery|rider commission)\b/,
      answer: 'The team will share rider rates, payout timing and onboarding terms through its official recruitment channels.',
      links: ['contact'], next: ['rider', 'riderRole'],
    },
    join: {
      question: 'How can I join GrabEat?',
      examples: 'can i partner with you|how do i register|i want to join|how do i sign up|work for grabeat|job opportunities|how can i apply|are you hiring',
      signal: /^(?:i (?:want to|would like to) |how (?:can|do) i |can i )?(?:join|apply|register|sign up|partner)(?: with (?:you|grabeat)| grabeat)?$|\b(?:hiring|jobs?|careers?)\b/,
      answer: 'Would you like to order as a student, sell meals from a kitchen or deliver as a rider? Choose the role you’re interested in and I’ll walk you through it.',
      next: ['account', 'vendor', 'rider'],
    },
    contact: {
      question: 'How do I contact the team?',
      examples: 'can i speak to a human|need a real person|customer care|how do i reach support|what is your phone number|your email address|what is your gmail|what is your snapchat|instagram handle|talk to someone|where are your socials|talk to an agent|speak to a representative|send feedback',
      signal: /^(?:support|grabeat support)$|\b(?:contact|customer (?:support|care)|(?:reach|need|get) support|support (?:team|email|number)|human|real person|agent|representative|phone number|email|gmail|whatsapp|instagram|tiktok|linkedin|snapchat|socials?|feedback)\b/,
      answer: contactAnswer, links: ['contact'], next: ['issue', 'vendor', 'rider'],
    },
    privacy: {
      question: 'Is this chat private?',
      examples: 'what happens to my messages|do you save this chat|does a human see my question|do you collect data|privacy policy|personal information|can you see my account|is my data safe|how do i delete this chat',
      signal: /\b(?:privacy|private|personal (?:data|information)|my data|my messages|(?:save|see|read) (?:my |this )?chat|chat history|delete (?:my |this )?chat)\b/,
      answer: 'Your questions are answered in this browser tab. Start over or reload the page to clear the conversation. The website privacy notice explains how this landing page works.',
      links: ['privacy'], next: ['terms', 'contact'],
    },
    terms: {
      question: 'Where are the terms of service?',
      examples: 'terms and conditions|what are your policies|where is the user agreement|legal terms|terms of use',
      signal: /\b(?:terms|conditions of use|legal|user agreement)\b/,
      answer: 'You can read the current website terms below. GrabEat will publish the final terms for orders, payments, deliveries and refunds before the service launches.',
      links: ['terms'], next: ['privacy', 'refund'],
    },
    scheduled: {
      question: 'Can I schedule an order?',
      examples: 'can i preorder|order in advance|group order|can i order from two restaurants|bulk orders|can i order for a friend|can i split a bill|schedule a delivery',
      signal: /\b(?:preorders?|pre orders?|in advance|group order|bulk|schedul\w*|split (?:a |the )?bill|two (?:kitchens|restaurants)|for (?:a |my )?friend)\b/,
      answer: 'In the app, you’ll choose a meal from a campus kitchen and select a drop-off point. GrabEat has yet to confirm scheduled, group or multi-kitchen orders.',
      next: ['order', 'dropoff', 'contact'],
    },
  };

  const starters = ['coverage', 'fees', 'rider'];

  function normalize(text) {
    return text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[’‘]/g, "'").replace(/\b(what|when|where|how)(?:'s|s)\b/g, '$1 is')
      .replace(/\b(can't|cant)\b/g, 'cannot').replace(/\b(didn't|didnt)\b/g, 'did not')
      .replace(/\bgra[bt][\s-]*eats?\b/g, 'grabeat').replace(/\bdrop[\s-]+offs?\b/g, 'dropoff')
      .replace(/\bplaystore\b/g, 'play store').replace(/\bappstore\b/g, 'app store')
      .replace(/\b(?:abeg|pls|plz)\b/g, 'please').replace(/\bu\b/g, 'you')
      .replace(/\b(d|ur)\b/g, word => word === 'd' ? 'the' : 'your')
      .replace(/[^a-z0-9\s]/g, ' ').trim().replace(/\s+/g, ' ');
  }

  const fillers = new Set(('a an the about at of for in on from with by as and or to i me we us my our you your ' +
    'is are am be been has have had it its this that there they their them do does did can could will would should ' +
    'how what which who any grabeat please really just also still now then if want know tell like get need some').split(' '));
  const wordGroups = [
    'order ordering orders buying buy purchase oder', 'delivery deliver delivers delivered delivering shipping',
    'campus campuses school schools university universities uni', 'meal meals food foods dishes dish',
    'rider riders driver drivers dispatcher dispatchers courier couriers dispatch', 'vendor vendors seller sellers',
    'kitchen kitchens cafe cafes restaurant restaurants canteen eateries eatery', 'hostel hostels dorm dorms dormitory',
    'price prices pricing cost costs costing charge charges fee fees naira expensive', 'pay paying payment payments',
    'start started launch launching launches opening', 'open available availability live',
    'join joining apply applying application register registration signup onboarding',
    'download downloading install installing installation', 'reach contact contacting speak talk',
    'store stores', 'status tracking track locate', 'location locations place places point points',
    'code codes coupon coupons', 'earn earnings salary wage wages', 'hour hours', 'time timing',
    'confirm confirmed confirmation', 'refund refunded refunds reimbursement', 'late delayed delay',
  ];
  const synonyms = new Map();
  for (const group of wordGroups) {
    const words = group.split(' ');
    for (const word of words) synonyms.set(word, words[0]);
  }

  function wordsOf(text) {
    const words = text.replace(/\bhow much\b/g, 'price').replace(/\bhow long\b/g, 'duration')
      .replace(/\bsign up\b/g, 'signup').split(' ');
    return words.filter(word => word && !fillers.has(word)).map(word => synonyms.get(word) || word);
  }

  const index = [];
  const exact = new Map();
  const frequency = new Map();
  for (const [id, topic] of Object.entries(topics)) {
    const examples = [topic.question, ...topic.examples.split('|')].map(normalize);
    const samples = examples.map(example => new Set(wordsOf(example)));
    const terms = new Set(samples.flatMap(sample => [...sample]));
    for (const term of terms) frequency.set(term, (frequency.get(term) || 0) + 1);
    for (const example of examples) exact.set(example, id);
    index.push({id, signal: topic.signal, samples});
  }
  const vocabulary = [...new Set([...frequency.keys(), ...synonyms.keys()])];

  // A place or dish can qualify another request, as in “delivery fee to my campus”.
  const backgroundSignals = new Set(['coverage', 'dropoff', 'stores', 'menu', 'kitchens', 'contact', 'join']);
  const specificSignals = new Set(['refund', 'paymentIssue', 'appPrice', 'earnings', 'vendorFees']);

  // Accept a single insertion, omission, substitution or adjacent transposition in a longer word.
  function nearWord(left, right) {
    if (Math.abs(left.length - right.length) > 1 || left[0] !== right[0]) return false;
    let i = 0;
    while (i < left.length && left[i] === right[i]) i++;
    if (left.length < right.length) return left.slice(i) === right.slice(i + 1);
    if (left.length > right.length) return left.slice(i + 1) === right.slice(i);
    return left.slice(i + 1) === right.slice(i + 1) ||
      (left[i] === right[i + 1] && left[i + 1] === right[i] && left.slice(i + 2) === right.slice(i + 2));
  }

  function correct(word) {
    if (word.length < 5 || frequency.has(word)) return word;
    const matches = new Set(vocabulary.filter(other => nearWord(word, other)).map(other => synonyms.get(other) || other));
    return matches.size === 1 ? [...matches][0] : word;
  }

  function weight(word) {
    return frequency.has(word) ? 1 + Math.log((index.length + 1) / (frequency.get(word) + 1)) : 2.5;
  }

  function similarity(query, sample) {
    let overlap = 0, total = 0;
    for (const word of query) {
      total += weight(word);
      if (sample.has(word)) overlap += weight(word);
    }
    for (const word of sample) total += weight(word);
    return total ? 2 * overlap / total : 0;
  }

  // These details have no published FAQ. A nearby word such as “campus” can otherwise select the wrong answer.
  const unlistedDetails = /\b(?:found(?:er|ers|ed)|ceo|shareholders?|headquarters|valuation|investors?|sponsor(?:s|ship|ships|ed|ing)?|scholarships?|insurance|insured|certifications?|accreditation|api|integrat(?:e|es|ion|ions)|franchis(?:e|es|ing)|packaging|catering|dark mode)\b/;
  const serviceWords = new Set(('grabeat monnify campus hostel kitchen vendor rider delivery meal order menu cart checkout pay billing ' +
    'invoice receipt refund price app pilot dropoff packaging account student merchant launch franchise').split(' '));

  function concernsGrabEat(text, previous) {
    if (/\bgrabeat\b/.test(text) || wordsOf(text).some(word => serviceWords.has(correct(word)))) return true;
    if (/\byour (?:company|business|organi[sz]ation|team|brand|website|platform|service|logo|ceo|founder|owner|office|head office|street address|ownership)\b/.test(text)) return true;
    if (/\b(?:this|the) (?:company|business|organi[sz]ation|team|brand|website|platform|service|founder|owner|ceo|office)(?: here| s name)?$/.test(text)) return true;
    if (/\b(?:do|will|can|could|would) you (?:offer|provide|accept|partner|sponsor|sell|supply|issue|work with)\b/.test(text)) return true;
    if (/\b(?:you|your|yours|the company)\b/.test(text) && (unlistedDetails.test(text) || /\blaunch\b/.test(text))) return true;
    return Boolean(previous) && /^(?:and |but )?(?:what about|how about|(?:do|does|can|will|would) (?:it|they|that)|what (?:is|are) (?:its|their))\b/.test(text);
  }

  function classify(text) {
    if (exact.has(text)) return exact.get(text);
    if (unlistedDetails.test(text)) return null;
    const words = new Set(wordsOf(text).map(correct));
    let best = null, bestScore = 0, runnerUp = 0, strong = false;
    for (const {id, signal, samples} of index) {
      const match = signal.test(text);
      const lexical = Math.max(...samples.map(sample => similarity(words, sample)));
      let score = lexical;
      if (match) {
        if (specificSignals.has(id)) score += 1.65;
        else if (backgroundSignals.has(id)) score += .78;
        else score += 1.2;
      }
      if (score > bestScore) {
        runnerUp = bestScore;
        best = id;
        bestScore = score;
        strong = match;
      } else {
        runnerUp = Math.max(runnerUp, score);
      }
    }
    if (strong) return best;
    if (bestScore >= .68 && (bestScore >= .94 || bestScore - runnerUp >= .065)) return best;
    // Recognize new campus names after checking specific questions about fees and drop-offs.
    if (/\b(?:are you|is grabeat) (?:available )?(?:at|in|on)\b|\b(?:you|grabeat) (?:deliver|operate|serve) (?:to|at|in|on)\b/.test(text)) return 'coverage';
    return null;
  }

  const riderTopics = ['rider', 'riderRole', 'earnings'];
  const vendorTopics = ['vendor', 'vendorTools', 'vendorFees'];
  function followUp(text, previous) {
    const short = text.replace(/^(?:(?:and|also|then|but|okay|ok|please|what about|how about) )+/, '');
    if (/^(?:the )?(?:pay|payouts?|rates?|salary)$/.test(short)) {
      if (riderTopics.includes(previous)) return 'earnings';
      if (vendorTopics.includes(previous)) return 'vendorFees';
    }
    if (topics[previous] && /^(?:how (?:do|can) i do (?:it|that)|how so)$/.test(short)) return previous;
    if (previous === 'costChoice' && /^(?:(?:the )?delivery|shipping)$/.test(short)) return 'fees';
    if (previous === 'costChoice' && /^(?:(?:the )?(?:food|meal|meals))$/.test(short)) return 'prices';
    if (previous === 'costChoice' && /^(?:the )?app$/.test(short)) return 'appPrice';
    if (previous === 'timeChoice' && /^(?:delivery|my food)$/.test(short)) return 'eta';
    if (previous === 'timeChoice' && /^(?:pilot|launch|the pilot)$/.test(short)) return 'launch';
    if (/^(?:how much(?: (?:is (?:it|that)|does (?:it|that) cost))?|(?:the )?(?:cost|price)|is it free)$/.test(short)) {
      if (riderTopics.includes(previous)) return 'earnings';
      if (vendorTopics.includes(previous)) return 'vendorFees';
      if (['stores', 'appPrice'].includes(previous)) return 'appPrice';
      if (['menu', 'kitchens', 'prices', 'ingredients'].includes(previous)) return 'prices';
      return previous ? 'fees' : 'costChoice';
    }
    if (/^(?:when|when exactly|when is (?:it|that)|what date|how soon|how long(?: (?:does|will) (?:it|that) take)?)$/.test(short)) {
      if (previous === 'refund') return 'refund';
      if (previous === 'stores' || previous === 'appPrice') return 'stores';
      if (riderTopics.includes(previous)) return 'rider';
      if (vendorTopics.includes(previous)) return 'vendor';
      if (['order', 'tracking', 'eta', 'dropoff', 'issue'].includes(previous)) return 'eta';
      return previous ? 'launch' : 'timeChoice';
    }
    if (/^(?:(?:how (?:can|do) i |where (?:can|do) i )(?:apply|sign up|register|join|get listed|partner with you)|what (?:are the )?requirements|how (?:can|do) i get started)$/.test(short)) {
      if (riderTopics.includes(previous)) return 'rider';
      if (vendorTopics.includes(previous)) return 'vendor';
      if (['order', 'account'].includes(previous)) return 'account';
      return 'join';
    }
    if (/^(?:where|where exactly|which ones|which one|which places|what locations)$/.test(short)) {
      if (previous === 'stores') return 'stores';
      if (previous === 'menu' || previous === 'kitchens') return 'kitchens';
      if (previous === 'dropoff' || previous === 'order') return 'dropoff';
      return 'coverage';
    }
    if (/^(?:a |as a |i am a )?(?:rider|driver|dispatcher)$/.test(short)) return 'rider';
    if (/^(?:a |as a |i am a )?(?:vendor|seller|restaurant owner)$/.test(short)) return 'vendor';
    if (/^(?:a |as a |i am a )?(?:student|customer)$/.test(short)) return 'account';
    if (/^(?:tell me more|can you explain(?: more)?|more(?: details)?|go on|what else)$/.test(short)) return 'more';
    return null;
  }

  const greetings = [
    [/^good (morning|afternoon|evening|day)\b/, match => 'Good ' + match[1] + '!'],
    [/^(how (?:you|una) dey|how body|how e dey go|how far(?: na)?(?=$| (?:please|grabeat|how|what|can|do|i)\b))\b/, () => 'I dey fine, thanks!'],
    [/^(?:how are you(?: doing)?(?: today)?|what is up|whats up|wassup)\b/, () => 'I’m here and ready to help!'],
    [/^(sannu|kedu|bawo|salaam)\b/, match => match[1][0].toUpperCase() + match[1].slice(1) + '!'],
    [/^(?:he+l+o+|hi+|hey+|hiya|yo|greetings|good to see you)\b/, () => 'Hi there!'],
  ];
  const thanks = /^(?:thank(?:s| you)(?: so much| a lot| very much)?|many thanks|cheers|much appreciated|appreciate it|nice one)$/;
  const praise = /^(?:i (?:love|like) (?:it|this|grabeat)|great (?:app|idea|job)|well done|you re (?:awesome|the best))$/;
  const okay = /^(?:okay|ok|cool|alright|great|got it)$/;
  const goodbye = /^(?:bye(?: bye)?|goodbye|good night|see you(?: later)?|take care)$/;
  const help = /^(?:help(?: me)?|i need help|(?:what|how) can you (?:do|help)(?: for me| me| me with)?|what can i ask(?: you)?|can (?:(?:you|someone) help me|i ask (?:you )?(?:a question|something))|i have a question|what is your name|who are you)$/;

  function stripGreeting(text) {
    for (const [pattern, reply] of greetings) {
      const match = text.match(pattern);
      if (match) return {
        greeting: reply(match),
        rest: text.slice(match[0].length).replace(/^(?:\s+(?:there|grabeat(?: support)?|team|everyone|o|oh|folks|assistant|guys|sir|ma))+\b/, '').trim(),
      };
    }
    return {greeting: '', rest: text};
  }

  // Only split on “and” inside one question when both parts independently identify different topics.
  function splitTopics(text) {
    if (exact.has(text)) return [text];
    const pair = text.split(/\s+and\s+/);
    if (pair.length !== 2 || /^(?:availability|conditions|delivery|prices?)$/.test(pair[1])) return [text];
    const first = classify(pair[0]), second = classify(pair[1]);
    return first && second && first !== second ? pair : [text];
  }

  function suggested(ids) {
    return ids.map(id => topics[id].question);
  }

  // Keep the useful published information when a visitor asks about a detail awaiting confirmation.
  const pendingTopics = new Set(['launch', 'minimum', 'offers', 'eta', 'hours', 'refund', 'earnings', 'vendorFees', 'scheduled']);

  function reply(input, previous = null, service = {android: false, ios: false, contactChannels: [], contactEmail: ''}) {
    const blocks = [], linkKeys = new Set(), seen = new Set();
    let current = previous, next = topics[previous]?.next || starters;
    let salutation = '', courtesy = '', relatedUnknown = false, unrelated = false, pending = false;
    const pieces = input.slice(0, 600).replace(/👋(?:[\u{1F3FB}-\u{1F3FF}])?/gu, ' hello ')
      .split(/[?!;\n]+|(?:,\s*|\s+(?:and(?: also)?|also|plus)\s+)(?=(?:how|when|where|what|which|who|can|do|does|is|are|will|why|i want)\b)/i);

    function answerTopic(id, query) {
      if (seen.has(id)) return;
      seen.add(id);
      if (id === 'costChoice' || id === 'timeChoice') {
        const cost = id === 'costChoice';
        blocks.push(cost ? 'Do you mean the delivery fee, the price of a meal or the cost of the app?' : 'Do you mean the app launch date or how long a delivery takes?');
        next = cost ? ['fees', 'prices', 'appPrice'] : ['launch', 'eta'];
        current = id;
        return;
      }
      if (id === 'more') {
        blocks.push(current ? 'Which part would you like to explore? Pick a follow-up below or type your question.' : 'I can walk you through ordering, delivery or joining GrabEat. Where would you like to start?');
        return;
      }
      const topic = topics[id];
      blocks.push(typeof topic.answer === 'function' ? topic.answer(service, id === 'stores' ? normalize(input) : query) : topic.answer);
      if (pendingTopics.has(id) || (id === 'fees' && /\b(?:how much|exact|rates?|amount)\b/.test(query))) pending = true;
      for (const key of topic.links || []) linkKeys.add(key);
      next = topic.next;
      current = id;
    }

    for (const piece of pieces) {
      let rest = normalize(piece);
      let part = stripGreeting(rest);
      while (part.greeting) {
        salutation = part.greeting;
        rest = part.rest;
        part = stripGreeting(rest);
      }
      const text = rest.replace(/^(?:(?:and|also|please|kindly|so) )+/, '')
        .replace(/\s+(?:please|thanks|thank you)$/, '').trim();
      if (!text || text === 'please') continue;
      if (thanks.test(text)) { courtesy = 'thanks'; continue; }
      if (praise.test(text)) { courtesy = 'praise'; continue; }
      if (okay.test(text)) { courtesy = 'okay'; continue; }
      if (goodbye.test(text)) { courtesy = 'bye'; continue; }
      if (/^are you (?:a |an )?(?:bot|robot|human|real|person|real person)$/.test(text)) { courtesy = 'identity'; continue; }
      if (help.test(text)) { courtesy = 'help'; continue; }
      for (const query of splitTopics(text)) {
        const id = followUp(query, current) || classify(query);
        if (id) answerTopic(id, query);
        else if (concernsGrabEat(query, current)) relatedUnknown = true;
        else unrelated = true;
      }
    }

    if (service.contactEmail && (relatedUnknown || pending)) {
      if (!blocks.some(text => text.includes(service.contactEmail))) {
        blocks.push('For more information, email GrabEat support at ' + service.contactEmail + '.');
      }
    } else if (relatedUnknown) {
      blocks.push('For more information, check the Contact section for ways to reach GrabEat support.');
      linkKeys.add('contact');
    }
    if (unrelated && !blocks.length) {
      blocks.push('I can help with GrabEat questions about meals, campus delivery, payments or joining the team. What would you like to know?');
    }
    if (blocks.length) {
      if (salutation) blocks[0] = salutation + ' ' + blocks[0];
    } else if (courtesy === 'bye') {
      blocks.push('Take care! Come back whenever you have a question about GrabEat.');
    } else if (courtesy === 'thanks') {
      blocks.push('You’re welcome! If anything else comes to mind, ask away.');
    } else if (courtesy === 'praise') {
      blocks.push('Thank you! It’s lovely to hear that. What would you like to know about GrabEat?');
    } else if (courtesy === 'okay') {
      blocks.push('Great! I’m here if you have another GrabEat question.');
    } else if (courtesy === 'identity') {
      const team = service.contactEmail ? ' You can reach our team at ' + service.contactEmail + '.' : '';
      blocks.push('This is the virtual chat for GrabEat support.' + team);
    } else if (courtesy === 'help') {
      blocks.push((salutation ? salutation + ' ' : '') + 'You’ve reached GrabEat support. I can help with campus coverage, orders, payments and joining as a rider or vendor. What’s on your mind?');
    } else {
      blocks.push((salutation || 'Hi there!') + ' What would you like to know about GrabEat?');
    }
    return {paragraphs: blocks, links: [...linkKeys].map(key => links[key]), suggestions: suggested(next), topic: current};
  }

  return {reply, starters: suggested(starters)};
})();