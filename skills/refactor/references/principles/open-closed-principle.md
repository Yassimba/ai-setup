# Open-Closed Principle (OCP)

Software entities (classes, modules, methods) are open for extension and closed for modification.

"Open for extension" means the behaviour of the entity can be changed or added to. "Closed for modification" means that change does not require editing the entity's own code and compiling it again. Together: build things whose behaviour can change while their source stays untouched. It is the O in SOLID.

## The simplest example

A method writes a report to a file, and the file name is written into the method:

```csharp
public void Save(Report report)
{
    File.WriteAllText("report.txt", report.Render());
}
```

Then the requirements change: in some situations the file needs a different name. The only way to get there is to open the method and edit it.

Had the file name been a parameter, the method would already allow that change:

```csharp
public void Save(Report report, string path)
{
    File.WriteAllText(path, report.Render());
}
```

Callers now choose the name. The method's behaviour changes and its source does not. It is open for extension and closed for modification.

## Other ways to get there

A parameter is the smallest tool. The same result comes from:

- **Inheritance.** A subclass overrides or adds behaviour, and the base class stays as it is.
- **Composition.** The class receives the varying behaviour as an object. The Strategy pattern is the common form: the class calls an interface, and each new behaviour is a new implementation of that interface.

Related: [SOLID](solid.md)

Source: <https://deviq.com/principles/open-closed-principle/>
