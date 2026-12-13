---
layout: post
title: "Date Math in CJA: Inside the Session and Across Channels"
subtitle: "Measure the time between two events with a derived field"
tags: [CJA]
read_time: 7
emoji: "⏱️"
---

I recently built a derived field that measures the time from someone's first product view on the website to an outbound sales call. It's a simple way to see how much time people need before they make another meaningful action. If the user then converts in the other channel, it also shows the hand-off time between our channels.

That opens up two kinds of questions.

One is about our own processes: how long does it take from someone showing interest online until a sales agent actually gets hold of them? Or how long does it take before we see them in a physical store? Maybe we can dive into how effective we are at the hand-offs between systems.

The other is about what happens in between: if there's a gap of a few hours, a day or even two, should we be communicating with the customer during that time, with a reminder, an email or an ad, or should we let them sleep? 

<img class="datadiaryimage--tall" src="{{ "/assets/images/date-math-concept.svg" | relative_url }}" alt="datemathconcept">


This is where I think Date Math gets more interesting when the two events come from different datasets.

---

## How Date Math works

Date Math is a function in derived fields. It takes two dates or date-times and returns the difference between them. You can decide whether it should return the output in anything from seconds to years. You can also compare a field against Today or Now, which is handy for things like "days since last order".

When you add the Date Math function in the derived field builder, it looks like this:

<img class="datadiaryimage--tall" src="{{ "/assets/images/DateMath.png" | relative_url }}" alt="The Date Math function in the CJA derived field builder, with Value 1, Value 2, scope and output granularity">

I think this is a good way of building the derived field. 

1. **Case When**: if a field that marks the first event is set (for example your product view event), then set the value to **Timestamp**, otherwise No value.
2. **Case When**: same logic for the second event.
3. **Date Math** (the final output): Value 1 is rule 1, Value 2 is rule 2. Then you pick a scope, pick Return the first or Return the last for each value, and pick an output granularity.


<img class="datadiaryimage--tall" src="{{ "/assets/images/date-math-builder.svg" | relative_url }}" alt="The Date Math Case When">


**Scope is the choice that matters most.** Session scope only finds both events if they happen in the same session. Person scope looks across all of that person's sessions in your reporting window. So "checkout start to purchase in one go" is Session, but "first product view to purchase, even if they came back three days later" is Person. Anything cross-channel is almost always Person, because a phone call the next day is not in the same session as the web visit.

**First or last** matters too. First product view to first call is a different question than last product view to first call. The first one tells you how long people consider. The second one tells you how fast we react after their last visit.


---

## Reading the output

The derived field gives you a dimension where each value is a duration, for example 47 (minutes). If you just drop it in a Freeform table with People as the metric you'll get a very long list of numbers, which is not super readable. But in your DataView settings you can fix this with **[Value Bucketing](https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/component-settings/value-bucketing)**

Then if you want to turn these buckets into something you can easily communicate ('within X' statements), create a cumulative percentage. You can use Excel for this. 

Durations always have a long tail. A few people who come back after 60 days will drag the average way up so a cumulative percentage column on the buckets shows you where half of the people have passed. 

<img class="datadiaryimage--tall" src="{{ "/assets/images/date-math-median.svg" | relative_url }}" alt="median">

(these are made-up numbers)

---

## Web-only sequences

I think there are some interesting things you can look into in relation to web-specific sequences: 

- **Checkout duration**: from checkout start to purchase. Then compare the people who finish in one session (Session scope) with the ones who come back later (Person scope).
- **Landing to first add-to-cart**: how quickly a landing page gets someone to do something, split by marketing channel.
- **Consideration time**: days from the first product view to purchase, per product category. I'd expect cheap and expensive products to look very different.
- **Form start to submit**: really long durations usually mean someone left and came back.
- **Search to result click**: long gaps might mean the results didn't match what people were looking for.

---

## Cross-channel sequences

I've mostly been curious about how long it takes before a visitor on our site buys when they end up buying somewhere else. Let's say you look at a product for a while, browse a bit, search, and then leave the site to compare with other websites. The next day you actually convert, just not on our website. Maybe it's a complex product, or you simply prefer talking to a real person before you commit to something. We find that conversion in our outbound sales channel.

Knowing how long that takes could change a few decisions:

- **Timing of reminders.** If a lot of people end up in another channel around 24 hours later, a reminder or a retargeting ad should land within that first day instead of being spread out over two weeks.
- **Warm leads.** It tells the sales team that the lead is warm the day after the product visit, not a week later.
- **Showing the website's part.** It helps me show that the website plays a part in sales that are closed somewhere else, instead of those visits just looking like they didn't convert.
- **A lookback window based on data.** We could pick the window for "web-assisted sales" from the actual gap, instead of guessing 7 or 30 days. And if it turns out to be closer to a week, that's a longer period where the visitor is still considering and might be more open to competitors.

I think there are definitely times where it's relevant to look at this. For instance, when the length of the gap is something you can act on. Like if you know most people call within two hours of abandoning their cart, that tells you when a reminder needs to land. If you know a quick callback converts better, you have an argument for staffing. If nobody will do anything differently whether the gap is ten minutes or ten days, a sequential segment that says "did this happen afterwards, yes or no" is probably enough.

Some cross-channel ideas:

- **Product view to call or sale**: my example. How long do people browse before a sales agent gets hold of them, or before the deal is closed? (Those are two different durations, so pick one.)
- **Chat to inbound call**: a call within 24 hours of a chat is a pretty good sign the chat didn't solve it.
- **Help article to chat**: very short gaps suggest the article didn't help at all.
- **Cart abandon to first contact**: when do people give up on the website and pick up the phone?
- **Order to first support contact**: contacts in the first week after an order often point to onboarding or delivery problems.


So that's where I'm at right now. Date Math gives me a way to answer the two questions I started with: how good are we at the hand-offs between our own channels, and what should we do with the time in between? I don't have the full answer yet. But I think it is really cool that we have an easy way of calculating this gap. It's gonna make a lot of conversations a lot easier, and I think that's where CJA is showing its value. I'm definitely gonna explore this much more! 