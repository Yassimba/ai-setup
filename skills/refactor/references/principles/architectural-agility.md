# Architectural Agility

Design the architecture so that it can adapt when requirements, conditions or technology change.

Ford and Parsons describe the principle in their book *Building Evolutionary Architectures*. The name is not widely used, and it is a philosophy more than a single rule: it groups the practices and patterns that make a system cheap to change later. The same idea shows up, under other names, in many architectural styles and methods.

An architecture is agile when a change stays local. Replacing the payment provider should touch the payment module, not every screen that shows a price. Architects get there with modular design, with small independent services, or with any other pattern that keeps the parts loosely coupled, meaning each part knows little about the others.

It applies the thinking of agile development to structure. Agile methods prefer the ability to respond to change over a plan fixed at the start. Architectural agility asks the same of the system's shape.

## What supports it

- **Agile development.** Work proceeds in short iterations and expects change. The architecture is revisited as the system grows, instead of being decided once.
- **Microservices.** The system is split into small services that are loosely coupled and can each be built, deployed and scaled alone. One service can evolve without disturbing the rest of the system.
- **Continuous delivery and DevOps.** Development and operations work closely together and release often, quickly and reliably. A team that can ship a change safely at any time can afford to change the architecture in small steps.

Related: [Delay Commitment](delay-commitment.md), [Tolerance for Imperfection](tolerance-for-imperfection.md)

Source: <https://deviq.com/principles/architectural-agility/>
