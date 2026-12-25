---
title: "The `<Request>` component got the wrong arguments"
stage: runtime
messages:
  - text: "No idle block provided for <Request> component, and no query or request was provided."
    package: "@warp-drive/ember"
    versions: ">=0.0.0"
  - text: "Invalid update mode for <Request />: ${val}"
    package: "@warp-drive/ember"
    versions: ">=0.0.0 <5.6.0"
  - text: "Invalid @autorefreshBehavior for <Request />: ${val}"
    package: "@warp-drive/ember"
    versions: ">=0.0.0 <5.6.0"
  - text: "Cannot use both @request and @query args with the <Request> component"
    package: "@warp-drive/ember"
    versions: ">=0.0.0 <5.6.0"
  - text: "You must provide either @request or an @query arg with the <Request> component"
    package: "@warp-drive/ember"
    versions: ">=0.0.0 <5.6.0"
  - text: "No idle block provided for <Paginate> component, and no query or request was provided."
    package: "@warp-drive/ember"
    versions: ">=5.9.0"
  - text: "Cannot supply a different store via context than was used to create the request"
    package: "@warp-drive/ember"
    versions: ">=0.0.0 <5.6.0"
  - text: "No store was provided to the <Request> component. Either provide a store via the @store arg or via the context API provided by ember-provide-consume-context."
    package: "@warp-drive/ember"
    versions: ">=0.0.0"
  - text: "No store was provided to the <Request> component. Either provide a store via the @store arg or by registering a store service."
    package: "@warp-drive/ember"
    versions: ">=0.0.0"
  - text: "No store was provided to the <Paginate> component. Either provide a store via the @store arg or via the context API provided by ember-provide-consume-context."
    package: "@warp-drive/ember"
    versions: ">=5.9.0"
  - text: "No store was provided to the <Paginate> component. Either provide a store via the @store arg or by registering a store service."
    package: "@warp-drive/ember"
    versions: ">=5.9.0"
fixes:
  - kind: change-code
    steps: |
      Pass `@request` or `@query`, not both, and add an `<:idle>` block if the value can be empty at first.

      ```hbs
      <Request @request={{this.request}}>
        <:idle>Choose a post</:idle>
        <:loading>Loading</:loading>
        <:content as |result|>{{result.data.title}}</:content>
        <:error as |error|>{{error.message}}</:error>
      </Request>
      ```

      With `@query`, the component needs the store. Pass it as `@store`.
---

The component either follows a request that you started, or starts one by itself.
