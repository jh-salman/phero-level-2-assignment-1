Topic 1: TypeScript এ Interface এবং Type এর মধ্যে পার্থক্য

TypeScript ব্যবহার করতে গিয়ে আমরা অনেক সময় Interface আর Type এই দুইটার মুখোমুখি হই। প্রথমে মনে হতে পারে দুটো একই জিনিস, কিন্তু আসলে কিছু গুরুত্বপূর্ণ পার্থক্য আছে।

প্রথমত, Interface সাধারণত ব্যবহার করা হয় কোনো object এর গঠন (structure) ঠিক করতে। ধরা যাক, একজন user এর নাম, ইমেইল, আর age থাকবে এগুলো interface দিয়ে খুব সহজে define করা যায়। আর প্রয়োজনে অন্য interface এটাকে extend করতে পারে। এই extend করার সুবিধাটা Interface এর বড় শক্তি।

Type অনেক বেশি বহুমুখী। Type এর মাধ্যমে object এর structure তো define করা যায়ই, তার সাথে union, tuple, primitive সব কিছুই করা যায়। যেমন type Result = string | number এই ধরনের flexibility Interface দেয় না।

আরেকটা পার্থক্য হলো declaration merging। Interface যদি দুইবার একই নামে declare করা হয়, TypeScript ও দুইটা merge করে একটা interface বানিয়ে ফেলে। কিন্তু Type alias-এর ক্ষেত্রে এটা একদমই সম্ভব না।

সাধারণভাবে বলা যায়—object-এর model বানাতে Interface বেশি উপযুক্ত, আর complex type বা union/intersection টাইপ বানাতে Type ভালো কাজ করে।
Topic 2: any, unknown এবং never এর পার্থক্য

TypeScript এর এই তিনটি type নতুনদের জন্য একটু confusing লাগে। কিন্তু আসলে এগুলোর কাজ একে অন্যের থেকে সম্পূর্ণ আলাদা।

any হলো TypeScript এর দরজা খুলে দেওয়ার মতো। তুমি এতে যাই assign করো, কোনো সমস্যাই হবে না। মানে compile time এ কোনো checking হবে না। তাই ভুল হলে TypeScript ধরতেও পারবে না। এজন্য এটা dangerous ভুল করে ব্যবহার করলে debugging কঠিন হয়ে যায়।

এর বিপরীতে unknown টাইপ অনেক নিরাপদ। unknown এ সব কিছু assign করা গেলেও, সেটা ব্যবহার করার আগে TypeScript তোমাকে টাইপ চেক করতে বাধ্য করে। যেমন string কিনা, number কিনা চেক না করলে TypeScript error দেবে। তাই বলা যায় unknown হলো safer alternative to any।

সবশেষে আছে never এই টাইপ এমন জায়গায় ব্যবহার হয় যেখান থেকে কোনো return এর প্রশ্নই আসে না। যেমন: কোনো ফাংশন যদি সবসময় error throw করে বা infinite loop থাকে তাহলে TypeScript জানে যে এটার return কখনোই ঘটবে না। সেই জন্য এর টাইপ never হয়।

